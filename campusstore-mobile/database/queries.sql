-- CampusStore — Assignment 7: query exercises
-- Run each numbered query on its own in the SQL Editor after seed.sql.

-- 1a. All categories
SELECT id, name, image FROM public.category ORDER BY id;

-- 1b. All products
SELECT id, name, category_id, quantity, price FROM public.products ORDER BY id;

-- 2. Products in one selected category (resolved by name, not a hard-coded ID)
SELECT id, name, quantity, price
FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Snack Break')
ORDER BY name;

-- 3. Case-insensitive partial name search
SELECT id, name, price FROM public.products WHERE name ILIKE '%LAMP%';

-- 4a. Products priced below ₹100
SELECT id, name, price FROM public.products WHERE price < 100 ORDER BY price;

-- 4b. All products sorted by ascending price
SELECT id, name, price FROM public.products ORDER BY price ASC;

-- 5. Products joined to their category names
SELECT p.id, p.name AS product, c.name AS category, p.price
FROM public.products AS p
JOIN public.category AS c ON c.id = p.category_id
ORDER BY c.name, p.name;

-- 6. Product count per category, including categories with no products (LEFT JOIN)
SELECT c.id, c.name, COUNT(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- 7a. Targeted update: give 'Trail Mix Cup' (Snack Break) a better photo. Only this row changes.
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?auto=format&fit=crop&w=800&q=80'
WHERE name = 'Trail Mix Cup'
  AND category_id = (SELECT id FROM public.category WHERE name = 'Snack Break')
RETURNING id, name, image;

-- 7b. Verify the updated row
SELECT id, name, image FROM public.products WHERE name = 'Trail Mix Cup';
