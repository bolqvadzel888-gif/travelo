/*
# TRAVELO initial schema (cars, bookings, profiles, settings)

1. New Tables
- `profiles`: one row per staff account (admin or owner). Created automatically
  from auth.users by a trigger. Role: 'admin' or 'owner'.
- `cars`: rental car listings. Each row belongs to an owner (auth user),
  has photos (jsonb array of URLs), city, vehicle type, daily price and a
  status ('pending' | 'approved' | 'rejected'). Only approved cars are public.
- `bookings`: customer booking requests (car rental, airport transfer or
  experience). Insertable by anonymous visitors, read/approved by admin.
- `settings`: singleton row (id = 1) holding the admin contact details
  (phone, WhatsApp, email, address) shown on the public site.

2. Functions & Triggers
- `is_admin()`: SECURITY DEFINER helper used by policies to check whether the
  current user has an admin profile (avoids RLS recursion on profiles).
- `handle_new_user()` + trigger on auth.users: the first public signup becomes
  admin (one-time bootstrap); users created by the service role (admin creating
  owner accounts) become 'owner'; any other public signup is rejected because
  registration is closed.

3. Security
- RLS enabled on all tables.
- Public (anon + authenticated) can SELECT approved cars and the settings row,
  and INSERT booking requests. Nothing else is public.
- Owners can CRUD only their own cars (status pending until approved).
- Admin can read all profiles/cars/bookings, update booking status, approve
  or reject cars, and update settings.
- Grants issued to anon, authenticated and service_role exactly as needed.
- Storage: public bucket `car-photos`; owners may upload only into a folder
  named with their own user id; admins may upload anywhere.
*/

-- ---------- profiles table ----------
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  full_name text,
  role text NOT NULL DEFAULT 'owner' CHECK (role IN ('admin','owner')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- ---------- helper function ----------
CREATE OR REPLACE FUNCTION public.is_admin() RETURNS boolean
LANGUAGE sql SECURITY DEFINER STABLE SET search_path = public AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- ---------- policies on profiles ----------
DROP POLICY IF EXISTS "Admin can view all profiles" ON public.profiles;
CREATE POLICY "Admin can view all profiles"
ON public.profiles FOR SELECT
TO authenticated
USING (auth.uid() = id OR public.is_admin());

GRANT SELECT ON public.profiles TO authenticated, service_role;

-- ---------- new-user trigger ----------
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  existing_count int;
BEGIN
  IF (SELECT auth.role()) = 'service_role' THEN
    INSERT INTO public.profiles (id, email, role)
    VALUES (NEW.id, NEW.email, 'owner');
  ELSE
    SELECT count(*) INTO existing_count FROM public.profiles;
    IF existing_count = 0 THEN
      INSERT INTO public.profiles (id, email, role)
      VALUES (NEW.id, NEW.email, 'admin');
    ELSE
      RAISE EXCEPTION 'Public registration is closed. Accounts are created by the administrator.';
    END IF;
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ---------- cars ----------
CREATE TABLE IF NOT EXISTS public.cars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  make text,
  model text,
  year int,
  vehicle_type text NOT NULL DEFAULT 'sedan',
  city text NOT NULL,
  description text,
  price_per_day numeric(10,2) NOT NULL,
  photos jsonb NOT NULL DEFAULT '[]'::jsonb,
  transmission text,
  seats int DEFAULT 5,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS cars_city_idx ON public.cars (city);
CREATE INDEX IF NOT EXISTS cars_status_idx ON public.cars (status);
CREATE INDEX IF NOT EXISTS cars_vehicle_type_idx ON public.cars (vehicle_type);

ALTER TABLE public.cars ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view approved cars" ON public.cars;
CREATE POLICY "Public can view approved cars"
ON public.cars FOR SELECT
TO anon, authenticated
USING (status = 'approved' OR owner_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "Owners can create own cars" ON public.cars;
CREATE POLICY "Owners can create own cars"
ON public.cars FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Owners and admin can update cars" ON public.cars;
CREATE POLICY "Owners and admin can update cars"
ON public.cars FOR UPDATE
TO authenticated
USING (owner_id = auth.uid() OR public.is_admin())
WITH CHECK (owner_id = auth.uid() OR public.is_admin());

DROP POLICY IF EXISTS "Owners and admin can delete cars" ON public.cars;
CREATE POLICY "Owners and admin can delete cars"
ON public.cars FOR DELETE
TO authenticated
USING (owner_id = auth.uid() OR public.is_admin());

GRANT SELECT ON public.cars TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.cars TO authenticated;

-- ---------- bookings ----------
CREATE TABLE IF NOT EXISTS public.bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  car_id uuid REFERENCES public.cars(id) ON DELETE SET NULL,
  service_type text NOT NULL DEFAULT 'car_rental' CHECK (service_type IN ('car_rental','transfer','experience')),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  city text,
  pickup_location text,
  dropoff_location text,
  pickup_date date,
  return_date date,
  message text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  admin_notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS bookings_status_idx ON public.bookings (status);

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit a booking request" ON public.bookings;
CREATE POLICY "Anyone can submit a booking request"
ON public.bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Admin and car owners can view bookings" ON public.bookings;
CREATE POLICY "Admin and car owners can view bookings"
ON public.bookings FOR SELECT
TO authenticated
USING (
  public.is_admin()
  OR EXISTS (
    SELECT 1 FROM public.cars c
    WHERE c.id = bookings.car_id AND c.owner_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "Admin can update bookings" ON public.bookings;
CREATE POLICY "Admin can update bookings"
ON public.bookings FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can delete bookings" ON public.bookings;
CREATE POLICY "Admin can delete bookings"
ON public.bookings FOR DELETE
TO authenticated
USING (public.is_admin());

GRANT INSERT ON public.bookings TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.bookings TO authenticated;

-- ---------- settings (admin contact shown on the site) ----------
CREATE TABLE IF NOT EXISTS public.settings (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  company_name text NOT NULL DEFAULT 'TRAVELO',
  tagline text,
  contact_name text,
  contact_phone text,
  contact_email text,
  whatsapp text,
  address text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO public.settings (id, company_name, tagline, contact_name, contact_phone, contact_email, whatsapp, address)
VALUES (1, 'TRAVELO', 'Your Journey Starts Here', 'TRAVELO Admin', '+995 599 00 00 00', 'info@travelo.ge', '+995599000000', 'Tbilisi, Georgia')
ON CONFLICT (id) DO NOTHING;

ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view settings" ON public.settings;
CREATE POLICY "Public can view settings"
ON public.settings FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Admin can update settings" ON public.settings;
CREATE POLICY "Admin can update settings"
ON public.settings FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

GRANT SELECT ON public.settings TO anon, authenticated;
GRANT UPDATE ON public.settings TO authenticated;

-- ---------- storage: car photos ----------
INSERT INTO storage.buckets (id, name, public)
VALUES ('car-photos', 'car-photos', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read car photos" ON storage.objects;
CREATE POLICY "Public read car photos"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'car-photos');

DROP POLICY IF EXISTS "Owners upload to own folder" ON storage.objects;
CREATE POLICY "Owners upload to own folder"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'car-photos'
  AND (
    public.is_admin()
    OR (storage.foldername(name))[1] = auth.uid()::text
  )
);

DROP POLICY IF EXISTS "Owners update own photos" ON storage.objects;
CREATE POLICY "Owners update own photos"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'car-photos'
  AND (public.is_admin() OR (storage.foldername(name))[1] = auth.uid()::text)
);

DROP POLICY IF EXISTS "Owners delete own photos" ON storage.objects;
CREATE POLICY "Owners delete own photos"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'car-photos'
  AND (public.is_admin() OR (storage.foldername(name))[1] = auth.uid()::text)
);
