# CampusStore

CampusStore is a campus-essentials browsing app built with Expo, Expo Router, TypeScript, and React Native.

## Milestone 1 — Static home

The A1 home screen introduces the CampusStore brand, a campus location, a search-field placeholder, and the “Shop by category” section. This milestone is intentionally static: the search is uncontrolled and category cards are not included yet.

The visual direction pairs a warm paper-like background with forest green and citrus accents, a compact campus identity header, and a bold editorial hero panel.

## Milestone 2 — Interactive home and categories

A2 adds a controlled search field with a conditional clear button, trimmed-query preview, and live suggestions from local category and product data. Selecting a suggestion opens its category; unmatched queries show helpful feedback. Five typed, campus-themed categories are rendered from local data through reusable `CategoryCard` components; tapping a card displays its category name in an alert. Category images have a built-in fallback for unavailable image URLs.

Category data and the reusable card are under `src/data` and `src/components`; the Expo Router home route is under `src/app`.

## Milestone 3 — Category navigation

A3 adds a root Stack with Home and Explore tabs and one dynamic `category/[id]` route. Selecting a category opens its ID-driven detail screen, with a “Products coming next” placeholder. Unknown IDs show a separate “Category not found” state. The browser back button returns to the screen that opened the category.

## Milestone 4 — Product data and reusable cards

A4 adds ten typed campus products across the five categories. Category detail screens filter the local product list by category ID and render reusable product cards with images, quantity, rupee prices, and a product-specific “Cart is coming soon” alert. ADD remains a placeholder; there is no cart state.

## Milestone 5 — Complete browsing experience

A5 renders each category’s filtered products with a two-column `FlatList`, stable product keys, a category/product-count header, and a valid-category empty state. Invalid category IDs retain their separate “Category not found” screen. Product ADD buttons remain placeholder alerts only.

## Milestone 6 — CampusStore database

A6 adds a Supabase (PostgreSQL) schema for the catalogue. The app still uses its local arrays at this milestone.

- `database/schema.sql` creates `public.category` and `public.products` and enables RLS on both. Run it once on a fresh project.
- `database/constraint-tests.sql` contains controlled tests showing that missing fields, duplicate names, negative prices, unknown categories and deleting a category with products are all rejected.

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCTS : contains
    CATEGORY {
        bigint id PK
        text name
        text image
        timestamptz created_at
    }
    PRODUCTS {
        bigint id PK
        bigint category_id FK
        text name
        text quantity
        numeric price
        text image
        integer stock
        boolean is_available
        timestamptz created_at
    }
```

**Relationship:** one category has many products, and each product belongs to exactly one category through `products.category_id → category.id`.

- The foreign key rejects a product whose category doesn't exist.
- `ON DELETE RESTRICT` blocks deleting a category that still has products, so no product is ever orphaned.
- `ON UPDATE CASCADE` keeps references correct if a category ID changes.

**Column choices:**

- IDs are generated identity numbers (`bigint`).
- `price` is `numeric(10,2)` with `CHECK (price >= 0)`, so it can be sorted and compared. The ₹ symbol is added only in the UI.
- `quantity` is text because it describes a pack size (`750 ml`, `A5 · 160 pages`), not stock.
- `stock` defaults to 0 and can't be negative. `is_available` defaults to true.
- `UNIQUE (category_id, name)` stops the same product from being seeded twice.

**Security:** RLS is enabled on both tables with no policies, so client roles can't read or write anything yet. Read-only access is added in A8. No passwords or keys are stored in this repository.

## Milestone 7 — Seeded campus catalogue and SQL queries

A7 fills the database with the campus catalogue: **5 categories and 16 products**. The app still uses local arrays at this milestone.

- **Manual insert:** `Room Reset` was added by hand in Table Editor.
- **`database/seed.sql`** inserts the rest:
  - Categories use `ON CONFLICT (name) DO NOTHING`, so the hand-made row isn't duplicated and the script is safe to re-run.
  - Products look up their category by name with a JOIN, so generated IDs are never assumed. `ON CONFLICT (category_id, name)` prevents duplicate products.
- **Product counts:** Lecture Kit 4, Snack Break 3, Study Setup 3, Bottle Bar 3, Room Reset 3. The categories with 3 products are used later to test the odd-count grid.
- **Images:** every product image is an HTTPS photo that was checked to load. No placeholders were needed.
- **`database/queries.sql`** answers the required questions:
  - all categories and products
  - products in one category
  - case-insensitive `ILIKE` search
  - prices below ₹100
  - sorting by price
  - a JOIN to category names
  - product counts per category, using `LEFT JOIN` so empty categories still appear
  - a targeted image update, followed by a SELECT to verify it

Results with the real IDs are recorded in [docs/evidence/a7-query-results.md](docs/evidence/a7-query-results.md).

## Milestone 8 — Secure read-only Data API

A8 makes the catalogue publicly readable but impossible to change from a client. The app still uses local arrays at this milestone.

- **`database/permissions.sql`:**
  - First revokes all privileges from `PUBLIC`, `anon` and `authenticated`.
  - Then grants only `SELECT` on `category` and `products`.
  - Keeps RLS on and adds two SELECT policies: every category is readable, and only products with `is_available = true` are readable.
  - Has no write policies.
- **`database/verify.sql`** checks RLS, the policies and each role's privileges.
- **`database/postman/CampusStore.postman_collection.json`** has the five API requests. It reads the URL and key from `{{SUPABASE_URL}}` and `{{SUPABASE_PUBLISHABLE_KEY}}` environment variables and stores no key values.

### Security model

| Layer | Controls | CampusStore setting |
|---|---|---|
| Table exposure | whether the Data API can reach a table | `public.category`, `public.products` |
| Grants | which operations a role may run | `anon`, `authenticated`: SELECT only |
| RLS policies | which rows a permitted query sees | all categories; products where `is_available = true` |

- **The publishable key is safe in the app.** It only identifies the project, and requests made with it run as `anon`, so grants and RLS decide what's allowed.
- **The database password and secret/service-role key never belong in the client.** They bypass these rules.
- **Access was proven through the API, not the SQL Editor.** The SQL Editor runs with elevated rights, so the tests used Postman with the guest key:
  - GET requests returned the expected rows.
  - A no-op price PATCH was denied with `401` (`42501 permission denied`) and the price didn't change.
  - A product set to `is_available = false` disappeared from public reads until it was restored.

Full results are in [docs/evidence/a8-api-results.md](docs/evidence/a8-api-results.md).

## Milestone 9 — Live categories on Home

A9 connects the app to Supabase and loads the Home category grid from the database.

- **`utils/supabase.ts`** creates the client from `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY`. If either is missing it exports `null`, and Home shows a configuration error instead of crashing.
- **Home** (`src/app/(tabs)/index.tsx`) fetches `id, name, image` from `category`, ordered by name, once in `useEffect`. It shows a loading, error or empty state, otherwise the `CategoryCard` grid. Database IDs are numbers, so they're converted with `String(row.id)` before navigation.
- **`src/types/category.ts`** holds the `Category` type, shared by Home and `CategoryCard`.
- At A9 the category screen and Explore still read the local arrays (with IDs aligned to 8–12). A10 removed them.

### Setup

1. Copy `.env.example` to `.env` (it's git-ignored).
2. Fill in your Project URL and **publishable** key (`sb_publishable_…`). Never use the secret or service-role key.
3. Restart Expo with `npx expo start -c` so the variables load.

### A9 tests

| Test | Result |
|---|---|
| `.env` present | 5 categories load from Supabase (01) |
| Request in progress | “Loading campus shelves…” (02) |
| `.env` missing | configuration error, no crash (03) |
| Wrong project URL | “Couldn’t load categories” with the request error (04) |
| Temporary filter matching no rows | “No categories yet” (05); filter removed afterwards |
| Tap each live card | opens `/category/8` … `/category/12` with the right title |
| Rename “Bottle Bar” to “Bottle Bar & Mugs” in Supabase, reopen Home | new name shows with no code change (06); renamed back afterwards |

## Milestone 10 — Live product catalogue

A10 removes the local arrays (`src/data/` is deleted). Every screen now reads from Supabase.

- **Architecture:** React Native → `supabase-js` (publishable key) → Supabase Data API → PostgreSQL, where grants allow SELECT only and RLS hides unavailable products.
- **Category screen** (`src/app/category/[id].tsx`):
  - Rejects non-numeric IDs as “Category not found” before any request.
  - Otherwise uses `Promise.all` to fetch the category with `.eq('id', id).maybeSingle()` and its products with `.eq('category_id', id).order('name')`.
  - The `useEffect` depends on `[id]`, clears the old data first, and ignores a response that arrives after the ID changes.
  - Rows are normalized with `String(id)`, `String(category_id)` and `Number(price)`.
  - Four distinct views: loading, request error, Category not found, and a valid category with no products (`ListEmptyComponent`).
- **Grid:** two-column `FlatList` with `keyExtractor={item => item.key}`. Each cell is a `flex: 1` wrapper and `ProductCard` fills it. An odd count adds one layout-only empty cell, so the last card stays half width; the header still shows the real count.
- **Explore** fetches categories the same way as Home, with the same states.
- **Home search** keeps the “Searching for:” preview, Clear and category-name suggestions from the fetched list. Product suggestions were removed with the local product array.
- **`src/types/product.ts`** holds `Product`. ADD still only shows a “Cart is coming soon” alert: no cart, counters or storage.

### Full setup from scratch

1. Create a Supabase project. In the SQL Editor run `database/schema.sql`, `seed.sql`, `permissions.sql`, then `verify.sql`.
2. Copy `.env.example` to `.env` and add the Project URL and publishable key.
3. `npm install`, then `npx expo start -c`.

### A10 tests

Every category showed only its own products, invalid IDs showed “Category not found”, Back left no stale data, and database edits appeared after reopening a category. Full results: [docs/evidence/a10-tests.md](docs/evidence/a10-tests.md).

## Navigation flow

1. Open **Home** or **Explore** from the tab bar.
2. Select a category card to push `/category/[id]` on the root Stack.
3. Use the Stack back button to return to the tab screen that opened the category.
4. An unknown ID shows “Category not found”; a valid category with no products shows its own empty-catalog message.

## Project structure

```text
database/
  schema.sql
  constraint-tests.sql
  seed.sql
  queries.sql
  permissions.sql
  verify.sql
  postman/
    CampusStore.postman_collection.json
docs/
  evidence/
    a7-query-results.md
    a8-api-results.md
    a10-tests.md
src/
  app/
    +html.tsx
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  types/
    category.ts
    product.ts
utils/
  supabase.ts
.env.example
screenshots/
  assignment-1/ … assignment-10/
```

## TypeScript models

- `Category` (`src/types/category.ts`): `id: string`, `name: string`, `image: string`
- `Product` (`src/types/product.ts`): `id: string`, `name: string`, `image: string`, `category_id: string`, `quantity: string`, `price: number`

Database IDs are numbers and `price` is `numeric`; screens convert them to these types when the data arrives.

## Verification scenarios

- Enter a category name, verify the matching suggestion opens its category, and verify unmatched queries show feedback. Check the trimmed “Searching for” preview and conditional clear button, then clear the query.
- Open each category from Home and Explore; verify its title and products match its ID, then go back. Verify `/category/999999` and `/category/abc` show “Category not found.”
- Verify the catalog has at least eight products, two per category, with no unknown category IDs. Check that the product grid shows two cards per row and that ADD displays the selected product’s name with “Cart is coming soon.”
- Temporarily add a category with no products in Supabase and verify “No products here yet” appears instead of the invalid-category message; delete it afterward.
- Run `npx tsc --noEmit` and `npx expo export --platform web`.

## Screenshots

### Assignment 1

<p>
  <img src="./screenshots/assignment-1/01-home-header-and-hero.png" alt="Home header and hero" width="180">
  <img src="./screenshots/assignment-1/02-search-and-shop-by-category.png" alt="Search and Shop by category" width="180">
</p>

### Assignment 2

<p>
  <img src="./screenshots/assignment-2/01-controlled-search-preview-and-clear.png" alt="Controlled search preview and clear" width="180">
  <img src="./screenshots/assignment-2/02-data-driven-category-grid.png" alt="Data-driven category grid" width="180">
</p>

### Assignment 3

<p>
  <img src="./screenshots/assignment-3/01-dynamic-category-detail.png" alt="Dynamic category detail" width="180">
  <img src="./screenshots/assignment-3/02-invalid-category-not-found.png" alt="Invalid category not found" width="180">
</p>

### Assignment 4

<p>
  <img src="./screenshots/assignment-4/01-snack-break-filtered-products.png" alt="Snack Break filtered products" width="180">
  <img src="./screenshots/assignment-4/02-bottle-bar-filtered-products.png" alt="Bottle Bar filtered products" width="180">
</p>

### Assignment 5

<p>
  <img src="./screenshots/assignment-5/01-flatlist-two-column-grid.png" alt="FlatList two-column grid" width="180">
  <img src="./screenshots/assignment-5/02-valid-empty-category.png" alt="Valid empty category" width="180">
  <img src="./screenshots/assignment-5/03-invalid-category-id.png" alt="Invalid category ID" width="180">
  <img src="./screenshots/assignment-5/04-home-search-regression.png" alt="Home search after refactor" width="180">
</p>

### Assignment 6

<p>
  <img src="./screenshots/assignment-6/01-products-table-definition.png" alt="Products table definition" width="380">
  <img src="./screenshots/assignment-6/02-negative-price-rejected.png" alt="Negative price rejected" width="380">
  <img src="./screenshots/assignment-6/03-unknown-category-rejected.png" alt="Unknown category rejected" width="380">
  <img src="./screenshots/assignment-6/04-delete-referenced-category-blocked.png" alt="Deleting a referenced category blocked" width="380">
  <img src="./screenshots/assignment-6/05-missing-image-rejected.png" alt="Missing image rejected" width="380">
  <img src="./screenshots/assignment-6/06-duplicate-name-rejected.png" alt="Duplicate category name rejected" width="380">
  <img src="./screenshots/assignment-6/07-rls-enabled.png" alt="RLS enabled on both tables" width="380">
</p>

### Assignment 7

<p>
  <img src="./screenshots/assignment-7/01-manual-table-editor-insert.png" alt="Manual Table Editor insert" width="380">
  <img src="./screenshots/assignment-7/02-seed-counts.png" alt="Seed counts" width="380">
  <img src="./screenshots/assignment-7/09-join-category-names.png" alt="Join with category names" width="380">
  <img src="./screenshots/assignment-7/10-count-per-category.png" alt="Products per category" width="380">
  <img src="./screenshots/assignment-7/11-targeted-update.png" alt="Targeted image update" width="380">
  <img src="./screenshots/assignment-7/12-update-verified.png" alt="Update verified" width="380">
</p>

All twelve query screenshots are in `screenshots/assignment-7/`.

### Assignment 8

<p>
  <img src="./screenshots/assignment-8/04-role-privileges.png" alt="Role privileges" width="380">
  <img src="./screenshots/assignment-8/07-get-category-10-products.png" alt="Products filtered by category ID" width="380">
  <img src="./screenshots/assignment-8/09-guest-patch-denied.png" alt="Guest PATCH denied" width="380">
  <img src="./screenshots/assignment-8/10-price-unchanged-and-unavailable-hidden.png" alt="Price unchanged and unavailable product hidden" width="380">
</p>

All ten A8 screenshots are in `screenshots/assignment-8/`.

### Assignment 9

<p>
  <img src="./screenshots/assignment-9/01-live-categories.png" alt="Live categories from Supabase" width="180">
  <img src="./screenshots/assignment-9/02-loading-state.png" alt="Loading state" width="180">
  <img src="./screenshots/assignment-9/03-missing-config-error.png" alt="Missing configuration" width="180">
  <img src="./screenshots/assignment-9/04-request-error.png" alt="Request error" width="180">
  <img src="./screenshots/assignment-9/05-empty-state.png" alt="Empty state" width="180">
  <img src="./screenshots/assignment-9/06-db-rename-reflected.png" alt="Database rename reflected" width="180">
</p>

### Assignment 10

<p>
  <img src="./screenshots/assignment-10/01-odd-count-grid.png" alt="Odd-count product grid" width="180">
  <img src="./screenshots/assignment-10/02-even-count-grid.png" alt="Even-count product grid" width="180">
  <img src="./screenshots/assignment-10/03-category-not-found.png" alt="Category not found" width="180">
  <img src="./screenshots/assignment-10/04-request-error.png" alt="Request error" width="180">
  <img src="./screenshots/assignment-10/05-explore-live.png" alt="Explore loads live" width="180">
  <img src="./screenshots/assignment-10/06-home-search.png" alt="Home search" width="180">
  <img src="./screenshots/assignment-10/07-db-update-and-insert.png" alt="Database update and insert shown" width="180">
  <img src="./screenshots/assignment-10/08-valid-empty-category.png" alt="Valid empty category" width="180">
</p>

## Run the app

```bash
npm install
cp .env.example .env   # then add your Supabase URL and publishable key
npx expo start
```

Use the Expo CLI to open the app on a device, emulator, or supported web browser. For a static web export, run `npx expo export --platform web`.
