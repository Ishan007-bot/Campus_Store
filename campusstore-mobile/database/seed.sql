-- CampusStore — Assignment 7: seed the campus catalogue
-- Run after schema.sql. Safe to re-run: existing rows are skipped, never duplicated.
--
-- Manual insertion demo: 'Room Reset' is inserted by hand in Table Editor BEFORE this
-- script runs. ON CONFLICT (name) DO NOTHING then skips it, so it is not duplicated.

-- 1. Categories (5)
INSERT INTO public.category (name, image)
VALUES
  ('Lecture Kit', 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80'),
  ('Snack Break', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'),
  ('Study Setup', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'),
  ('Bottle Bar',  'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'),
  ('Room Reset',  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80')
ON CONFLICT (name) DO NOTHING;

SELECT id, name FROM public.category ORDER BY id;

-- 2. Products (16): Lecture Kit 4, Snack Break 3, Study Setup 3, Bottle Bar 3, Room Reset 3.
-- Category IDs are looked up by name (JOIN); generated IDs are never assumed.
INSERT INTO public.products (name, category_id, quantity, price, image)
SELECT v.name, c.id, v.quantity, v.price, v.image
FROM (VALUES
  ('Lecture Kit', 'Grid Day Notebook',     'A5 · 160 pages',           149, 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80'),
  ('Lecture Kit', 'Color Tab Set',         '5 colors · 100 tabs',       79, 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80'),
  ('Lecture Kit', 'Click Gel Pen',         '0.5 mm · black ink',        25, 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80'),
  ('Lecture Kit', 'Sticky Note Pad',       '100 sheets · 76 × 76 mm',   59, 'https://images.unsplash.com/photo-1586892477838-2b96e85e0f96?auto=format&fit=crop&w=800&q=80'),
  ('Snack Break', 'Trail Mix Cup',         '40 g · resealable cup',     69, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'),
  ('Snack Break', 'Late Lab Cookies',      '4 cookies · 120 g',         89, 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80'),
  ('Snack Break', 'Study Bite Chocolates', '8 pieces · 120 g',          99, 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80'),
  ('Study Setup', 'Pocket Desk Lamp',      'USB rechargeable',         599, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'),
  ('Study Setup', 'Focus Timer',           '60-minute dial',           349, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'),
  ('Study Setup', 'Wireless Mouse',        '2.4 GHz · AA battery',     549, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80'),
  ('Bottle Bar',  'Daily Steel Bottle',    '750 ml · stainless steel', 399, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'),
  ('Bottle Bar',  'Hydration Tumbler',     '600 ml · insulated',       299, 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80'),
  ('Bottle Bar',  'Ceramic Chai Mug',      '300 ml · ceramic',         199, 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80'),
  ('Room Reset',  'Soft Study Cushion',    '40 × 40 cm',               449, 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80'),
  ('Room Reset',  'Warm Desk Light',       'USB · 3 brightness modes', 699, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80'),
  ('Room Reset',  'Soft Floor Rug',        '90 × 150 cm',              799, 'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=80')
) AS v (category_name, name, quantity, price, image)
JOIN public.category AS c ON c.name = v.category_name
ON CONFLICT (category_id, name) DO NOTHING;

-- 3. Checks: expect 5 categories, 16 products, and 16 products joined to a real category.
SELECT
  (SELECT COUNT(*) FROM public.category) AS categories,
  (SELECT COUNT(*) FROM public.products) AS products,
  (SELECT COUNT(*) FROM public.products p JOIN public.category c ON c.id = p.category_id) AS products_with_valid_category;
