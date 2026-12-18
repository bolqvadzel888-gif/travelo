/*
# Fix new-user trigger for customers + admin-created owners

1. Changes
- handle_new_user() reworked:
  * Accounts created by the admin (service role / Supabase auth admin API)
    become 'owner' — no public owner registration.
  * The very first account on a fresh database becomes 'admin' (bootstrap).
  * Public sign-ups become 'customer'.
- Grant INSERT on profiles to supabase_auth_admin so the auth trigger can
  create profile rows when accounts are created through the admin API.

2. Security
- Role assignment happens server-side only; nobody can self-assign owner/admin.
*/

CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  existing_count int;
BEGIN
  IF (SELECT current_user) IN ('supabase_auth_admin', 'service_role') THEN
    INSERT INTO public.profiles (id, email, role)
    VALUES (NEW.id, NEW.email, 'owner');
  ELSE
    SELECT count(*) INTO existing_count FROM public.profiles;
    IF existing_count = 0 THEN
      INSERT INTO public.profiles (id, email, role)
      VALUES (NEW.id, NEW.email, 'admin');
    ELSE
      INSERT INTO public.profiles (id, email, role)
      VALUES (NEW.id, NEW.email, 'customer');
    END IF;
  END IF;
  RETURN NEW;
END $$;

GRANT INSERT ON public.profiles TO supabase_auth_admin;
