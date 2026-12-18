# A10 test results — live product catalogue

All tests ran against the `campusstore-dev` Supabase project through the app (Expo web export, 390×844 viewport), using the publishable key only.

| # | Test | Expected | Result | Screenshot |
|---|---|---|---|---|
| 1 | Open every category (IDs 8–12) | only that category's products; counts match the A7 join | Room Reset 3, Lecture Kit 4, Snack Break 3, Study Setup 3, Bottle Bar 3 | 01, 02 |
| 2 | Odd count (Snack Break, 3) | equal-width cards, last card half width, header “3 ITEMS” | as expected; one layout-only empty cell | 01 |
| 3 | `/category/999999` and `/category/abc` | “Category not found” | both pass; `abc` is rejected before any request | 03 |
| 4 | Wrong project URL in the build | request-error view | “Couldn’t load this shelf – TypeError: Failed to fetch” | 04 |
| 5 | Home → Lecture Kit → Back → Bottle Bar | only Bottle Bar products, no stale Lecture Kit items | pass | — |
| 6 | Explore tab | categories load live and open `/category/[id]` | pass | 05 |
| 7 | Home search “snack” | preview, Clear, Snack Break suggestion opens `/category/10` | pass; Clear hides the preview | 06 |
| 8 | Update in Supabase: Trail Mix Cup price 69 → 75 | new price after reopening | ₹75 shown | 07 |
| 9 | Insert “Masala Peanuts” (₹45) into Snack Break | appears after reopening; count becomes 4 | “4 ITEMS”, even grid | 07 |
| 10 | Insert empty category “Lab Gear” (ID 14) | valid empty state, different from not found | “0 ITEMS” and “No products here yet” | 08 |
| 11 | ADD | product-specific “Cart is coming soon” alert, no cart state | unchanged code path; `Alert.alert` is a no-op on web, so check on a phone | — |

## Cleanup

Tests 8–10 were reverted afterwards: price set back to 69, Masala Peanuts deleted, Lab Gear deleted.

## Known limitations

- Product and category images come from an external host (Unsplash). If one fails, `ProductCard` shows a lettered fallback.
- Masala Peanuts reused an existing image URL because it was a temporary test row.
