# A8 — Data API security and Postman results

All requests used the project URL and the **publishable** key (`apikey` header) from a private Postman environment. No secret/service-role key was used, and no key value appears in this repository or its screenshots. Screenshots are in `screenshots/assignment-8/`.

## Database configuration (`permissions.sql`, checked with `verify.sql`)

| Check | Result | Screenshot |
|---|---|---|
| Existing policies before the first run | none, so no duplicates were created | 01 |
| RLS enabled | `category true`, `products true` | 02 |
| Policies | `Public can read categories` — SELECT, `{anon,authenticated}`, `true`; `Public can read available products` — SELECT, `{anon,authenticated}`, `is_available = true` | 03 |
| Privileges | `anon` and `authenticated` on both tables: `can_read true`, `can_insert false`, `can_update false`, `can_delete false` | 04 |

## Postman requests (`database/postman/CampusStore.postman_collection.json`)

| # | Request | Result | Screenshot |
|---|---|---|---|
| 1 | `GET /rest/v1/category?select=id,name,image&order=id.asc` | `200 OK`, 5 categories (ids 8–12) | 05 |
| 2 | `GET /rest/v1/products?select=…&order=id.asc` | `200 OK`, 16 products | 06 |
| 3 | `GET /rest/v1/products?…&category_id=eq.10` | `200 OK`, only Snack Break: Trail Mix Cup, Late Lab Cookies, Study Bite Chocolates | 07 |
| 4 | `GET /rest/v1/products?…&price=lt.100&order=price.asc` | `200 OK`, from Click Gel Pen ₹25 upward, all below ₹100 | 08 |
| 5 | `PATCH /rest/v1/products?id=eq.15` with `{ "price": 599 }` (no-op) | **`401 Unauthorized`**, code `42501`, `permission denied for table products` | 09 |

**Write denied, data unchanged:** after the PATCH, request 2 still returns Pocket Desk Lamp (id 15) at `599.00` (screenshot 10).

**Availability policy:** Focus Timer (id 16) was temporarily set to `is_available = false` in Table Editor. Request 2 then skipped from id 15 to id 17, so the hidden product was not visible publicly (screenshot 10). It was then set back to `true`.

## Why this is secure

- **Table exposure** decides whether the Data API can reach a table at all (`public` schema, `category` and `products`).
- **Grants** decide which operations a role may perform. `anon` and `authenticated` only have `SELECT`, so the PATCH failed with `42501` before any row was considered.
- **RLS policies** decide which rows a permitted SELECT can see: every category, and only products where `is_available = true`.
- **The publishable key** only identifies the project; requests made with it run as `anon`. Grants and RLS are the real security boundary, so it is safe inside the app.
- **The database password and secret/service-role key** bypass these rules, so they must never be in the app, Postman exports or this repo.
- **The SQL Editor** runs as a privileged role, so a query working there proves nothing about public access. That's why access was tested over the API with the guest key.
