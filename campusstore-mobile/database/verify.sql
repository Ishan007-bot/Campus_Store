-- CampusStore — Assignment 8: verify RLS, policies and privileges
-- Run each block on its own after permissions.sql.
-- Note: the SQL Editor runs as a privileged role, so these checks inspect the
-- configuration; real client access is proven separately with Postman.

-- 1. RLS enabled (expect true for both tables)
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');

-- 2. Policies (expect exactly two SELECT policies for {anon,authenticated})
SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename;

-- 3. Privileges (expect can_read = true and every write column = false)
SELECT r.role_name, t.table_name,
  has_table_privilege(r.role_name, t.table_name, 'SELECT') AS can_read,
  has_table_privilege(r.role_name, t.table_name, 'INSERT') AS can_insert,
  has_table_privilege(r.role_name, t.table_name, 'UPDATE') AS can_update,
  has_table_privilege(r.role_name, t.table_name, 'DELETE') AS can_delete
FROM (VALUES ('anon'), ('authenticated')) AS r (role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t (table_name)
ORDER BY r.role_name, t.table_name;
