-- CampusStore — Assignment 6: constraint tests
-- Run each numbered block on its own in the SQL Editor (an error stops the rest of a script).
-- Tests 2–6 must FAIL with the error noted. Test 7 cleans up.

-- 1. Generated ID: a valid row is accepted and receives an ID. (Should succeed.)
INSERT INTO public.category (name, image)
VALUES ('Test Shelf', 'https://placehold.co/400x400/png?text=Test')
RETURNING id, name, created_at;

-- 2. Missing required field → null value in column "image" violates not-null constraint
INSERT INTO public.category (name) VALUES ('No Image Shelf');

-- 3. Duplicate category name → duplicate key value violates unique constraint "category_name_key"
INSERT INTO public.category (name, image)
VALUES ('Test Shelf', 'https://placehold.co/400x400/png?text=Duplicate');

-- 4. Negative price → violates check constraint "products_price_check"
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT 'Negative Pen', id, '1 pc', -10, 'https://placehold.co/400x400/png?text=Pen'
FROM public.category WHERE name = 'Test Shelf';

-- 5. Category that does not exist → violates foreign key constraint "products_category_id_fkey"
INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('Orphan Pen', 999999, '1 pc', 10, 'https://placehold.co/400x400/png?text=Pen');

-- 6. Delete a category that still has products → update or delete on table "category"
--    violates foreign key constraint "products_category_id_fkey" on table "products"
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT 'Test Pen', id, '1 pc', 10, 'https://placehold.co/400x400/png?text=Pen'
FROM public.category WHERE name = 'Test Shelf';
-- (the insert above should succeed; run the delete below separately)
DELETE FROM public.category WHERE name = 'Test Shelf';

-- 7. Clean up the test rows (product first, then category).
DELETE FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Test Shelf');
DELETE FROM public.category WHERE name = 'Test Shelf';

-- 8. Confirm RLS is enabled on both tables (expect rowsecurity = true twice).
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');
