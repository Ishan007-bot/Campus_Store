# A7 — Seed and query results

Results from the `campusstore-dev` Supabase project, run in the SQL Editor. Screenshots are in `screenshots/assignment-7/`. IDs start at 8 because rows inserted and deleted during the A6 constraint tests used up the earlier identity values; identity IDs are never reused.

## Seed

- **Manual insert:** `Room Reset` was added in Table Editor first (id 8, screenshot 01).
- **Batch seed:** `seed.sql` then added the other 4 categories. `ON CONFLICT (name) DO NOTHING` skipped Room Reset, so it was not duplicated.
- **Counts** (screenshot 02): `categories 5 | products 16 | products_with_valid_category 16`. Every product references a real category.

| Category ID | Category | Products |
|---:|---|---:|
| 8 | Room Reset | 3 |
| 9 | Lecture Kit | 4 |
| 10 | Snack Break | 3 |
| 11 | Study Setup | 3 |
| 12 | Bottle Bar | 3 |

Odd-count categories (for the A10 grid test): Room Reset, Snack Break, Study Setup, Bottle Bar (3 each).

## Queries (`queries.sql`)

| # | Question | Result | Screenshot |
|---|---|---|---|
| 1a | All categories | 5 rows, ids 8–12 | 03 |
| 1b | All products | 16 rows, ids 8–23 | 04 |
| 2 | Products in Snack Break | Late Lab Cookies ₹89, Study Bite Chocolates ₹99, Trail Mix Cup ₹69 | 05 |
| 3 | `name ILIKE '%LAMP%'` (case-insensitive) | Pocket Desk Lamp (id 15) ₹599 | 06 |
| 4a | Price below ₹100 | 6 rows: Click Gel Pen 25, Sticky Note Pad 59, Trail Mix Cup 69, Color Tab Set 79, Late Lab Cookies 89, Study Bite Chocolates 99 | 07 |
| 4b | Sorted by ascending price | 16 rows, from Click Gel Pen ₹25 to Soft Floor Rug ₹799 | 08 |
| 5 | JOIN products to category names | 16 rows, each with its category name | 09 |
| 6 | Count per category (LEFT JOIN + GROUP BY) | Room Reset 3, Lecture Kit 4, Snack Break 3, Study Setup 3, Bottle Bar 3 | 10 |
| 7a | Targeted image update for Trail Mix Cup | `RETURNING` shows exactly 1 row (id 12) | 11 |
| 7b | Verify the update | id 12 now has the `photo-1608797178974` almond image | 12 |

The update used `WHERE name = 'Trail Mix Cup' AND category_id = (Snack Break)`, so only that one row changed. No bulk updates or deletes were run.
