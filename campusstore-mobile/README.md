# CampusStore

CampusStore is a campus-essentials browsing app built with Expo, Expo Router, TypeScript, and React Native.

## Milestone 1 — Static home

The A1 home screen introduces the CampusStore brand, a campus location, a search-field placeholder, and the “Shop by category” section. This milestone is intentionally static: the search is uncontrolled and category cards are not included yet.

The visual direction pairs a warm paper-like background with forest green and citrus accents, a compact campus identity header, and a bold editorial hero panel.

## Milestone 2 — Interactive home and categories

A2 adds a controlled search field with a conditional clear button and trimmed-query preview. The preview does not filter categories. Five typed, campus-themed categories are rendered from local data through reusable `CategoryCard` components; tapping a card displays its category name in an alert. Category images have a built-in fallback for unavailable image URLs.

Category data and the reusable card are under `src/data` and `src/components`; the Expo Router home route is under `src/app`.

## Milestone 3 — Category navigation

A3 adds a root Stack with Home and Explore tabs and one dynamic `category/[id]` route. Selecting a category opens its ID-driven detail screen, with a “Products coming next” placeholder. Unknown IDs show a separate “Category not found” state. The browser back button returns to the screen that opened the category.

## Milestone 4 — Product data and reusable cards

A4 adds ten typed campus products across the five categories. Category detail screens filter the local product list by category ID and render reusable product cards with images, quantity, rupee prices, and a product-specific “Cart is coming soon” alert. ADD remains a placeholder; there is no cart state.

## Run the app

```bash
npm install
npx expo start
```

Use the Expo CLI to open the app on a device, emulator, or supported web browser.
