/*
# Add customer accounts and booking ownership

1. Changes
- profiles.role now supports 'customer' in addition to 'admin' and 'owner'.
- bookings.owner_id (uuid, optional): links a booking to the signed-in customer
  who placed it; null for guest requests made without an account.
- bookings RLS: customers can see and cancel (delete) their OWN bookings.
  Insert stays open to everyone (guests included). Admin approval unchanged.
- New SECURITY DEFINER function get_my_role() for policies; granted to anon
  (needed for browsing) and authenticated.
- Storage: customers may upload into their own 'customer-photos' folder
  (reserved for future profile pictures); owners/admin unchanged.

2. Security
- Customers can only ever read/delete rows where owner_id = their own id.
- Nothing about the public guest flow changes.
*/

-- role can now be customer
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
ALTER TABLE public.profiles ADD CONSTRAINT profiles_role_check
CHECK (role IN ('admin','owner','customer'));

-- helper for role checks
CREATE OR REPLACE FUNCTION public.get_my_role() RETURNS text
LANGUAGE sql SECURITY DEFINER STABLE SET search_path = public AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$;

GRANT EXECUTE ON FUNCTION public.get_my_role() TO anon, authenticated;

-- link bookings to the customer who placed them
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS owner_id uuid DEFAULT auth.uid()
REFERENCES public.profiles(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS bookings_owner_idx ON public.bookings (owner_id);

DROP POLICY IF EXISTS "Admin and car owners can view bookings" ON public.bookings;
CREATE POLICY "Admin and car owners can view bookings"
ON public.bookings FOR SELECT
TO authenticated
USING (
  public.is_admin()
  OR owner_id = auth.uid()
  OR EXISTS (
    SELECT 1 FROM public.cars c
    WHERE c.id = bookings.car_id AND c.owner_id = auth.uid()
  )
);

DROP POLICY IF EXISTS "Customers can cancel own bookings" ON public.bookings;
CREATE POLICY "Customers can cancel own bookings"
ON public.bookings FOR DELETE
TO authenticated
USING (owner_id = auth.uid());

-- customers upload only into their own folder (photos bucket stays public-read)
DROP POLICY IF EXISTS "Customers upload own avatar" ON storage.objects;
CREATE POLICY "Customers upload own avatar"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'car-photos'
  AND (storage.foldername(name))[1] = 'customer-' || auth.uid()::text
);

DROP POLICY IF EXISTS "Customers delete own avatar" ON storage.objects;
CREATE POLICY "Customers delete own avatar"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'car-photos'
  AND (storage.foldername(name))[1] = 'customer-' || auth.uid()::text
);
