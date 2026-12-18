/*
# Fix: grant anon permission to run the is_admin helper

1. Problem
- The public car-listing policy calls the is_admin() helper to decide whether a
  signed-in visitor is an admin. Anonymous visitors (people just browsing the
  site) were denied permission to even run that helper, so every car-listing
  request failed with "permission denied for function is_admin".

2. Changes
- Grant EXECUTE on is_admin() to the anon role. This does not reveal any data:
  the function only returns true/false about the current visitor, and anon
  visitors always get false.

3. Security
- No policy changes. Read access is still limited to approved cars.
*/

GRANT EXECUTE ON FUNCTION public.is_admin() TO anon;
