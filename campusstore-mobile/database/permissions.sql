-- CampusStore — Assignment 8: read-only Data API access
-- Run once, after seed.sql. Run step 0 first and check for existing policies
-- so you do not create duplicates (CREATE POLICY fails if the name already exists).

-- 0. Inspect existing policies on the catalogue tables (expect none before the first run).
SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- 1. Operation privileges: client roles may only SELECT.
--    Remove every inherited privilege first, then grant read access back.
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
FROM PUBLIC, anon, authenticated;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

-- 2. Row Level Security stays on (enabled in schema.sql; repeated here as a guard).
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- 3. Row policies: every category is public; only available products are public.
--    No INSERT, UPDATE or DELETE policies exist, so clients can never write.
CREATE POLICY "Public can read categories"
ON public.category
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Public can read available products"
ON public.products
FOR SELECT
TO anon, authenticated
USING (is_available = true);
