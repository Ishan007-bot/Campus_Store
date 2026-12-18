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

## Navigation flow

1. Open **Home** or **Explore** from the tab bar.
2. Select a category card to push `/category/[id]` on the root Stack.
3. Use the Stack back button to return to the tab screen that opened the category.
4. An unknown ID shows “Category not found”; a valid category with no products shows its own empty-catalog message.

## Project structure

```text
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
  data/
    categories.ts
    products.ts
screenshots/
  assignment-1/ … assignment-5/
```

## TypeScript models

- `Category`: `id: string`, `name: string`, `image: string`
- `Product`: `id: string`, `categoryId: string`, `name: string`, `price: number`, `quantity: string`, `image: string`

## Verification scenarios

- Enter a category or product query, verify matching suggestions, select one to open its category, and verify unmatched queries show feedback. Check the trimmed “Searching for” preview and conditional clear button, then clear the query.
- Open each category from Home and Explore; verify its title and products match its ID, then go back. Verify `/category/999` shows “Category not found.”
- Verify the catalog has at least eight products, two per category, with no unknown category IDs. Check that the product grid shows two cards per row and that ADD displays the selected product’s name with “Cart is coming soon.”
- Temporarily use an empty product list for a valid category and verify “No products here yet” appears instead of the invalid-category message; restore the category filter afterward.
- Run `npx tsc --noEmit` and `npx expo export --platform web`.

## Screenshots

### Assignment 1

![Home header and hero](./screenshots/assignment-1/01-home-header-and-hero.png)
![Search and Shop by category](./screenshots/assignment-1/02-search-and-shop-by-category.png)

### Assignment 2

![Controlled search preview and clear](./screenshots/assignment-2/01-controlled-search-preview-and-clear.png)
![Data-driven category grid](./screenshots/assignment-2/02-data-driven-category-grid.png)

### Assignment 3

![Dynamic category detail](./screenshots/assignment-3/01-dynamic-category-detail.png)
![Invalid category not found](./screenshots/assignment-3/02-invalid-category-not-found.png)

### Assignment 4

![Snack Break filtered products](./screenshots/assignment-4/01-snack-break-filtered-products.png)
![Bottle Bar filtered products](./screenshots/assignment-4/02-bottle-bar-filtered-products.png)

### Assignment 5

![FlatList two-column grid](./screenshots/assignment-5/01-flatlist-two-column-grid.png)
![Valid empty category](./screenshots/assignment-5/02-valid-empty-category.png)
![Invalid category ID](./screenshots/assignment-5/03-invalid-category-id.png)
![Home search after refactor](./screenshots/assignment-5/04-home-search-regression.png)

## Run the app

```bash
npm install
npx expo start
```

Use the Expo CLI to open the app on a device, emulator, or supported web browser. For a static web export, run `npx expo export --platform web`.
