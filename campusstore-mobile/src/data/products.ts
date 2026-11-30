export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'grid-day-notebook',
    categoryId: 'lecture-kit',
    name: 'Grid Day Notebook',
    price: 149,
    quantity: 'A5 · 160 pages',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'color-tab-set',
    categoryId: 'lecture-kit',
    name: 'Color Tab Set',
    price: 79,
    quantity: '5 colors · 100 tabs',
    image:
      'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'trail-mix-cup',
    categoryId: 'snack-break',
    name: 'Trail Mix Cup',
    price: 69,
    quantity: '40 g · resealable cup',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'late-lab-cookies',
    categoryId: 'snack-break',
    name: 'Late Lab Cookies',
    price: 89,
    quantity: '4 cookies · 120 g',
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pocket-desk-lamp',
    categoryId: 'study-setup',
    name: 'Pocket Desk Lamp',
    price: 599,
    quantity: 'USB rechargeable',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'focus-timer',
    categoryId: 'study-setup',
    name: 'Focus Timer',
    price: 349,
    quantity: '60-minute dial',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'daily-steel-bottle',
    categoryId: 'bottle-bar',
    name: 'Daily Steel Bottle',
    price: 399,
    quantity: '750 ml · stainless steel',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hydration-tumbler',
    categoryId: 'bottle-bar',
    name: 'Hydration Tumbler',
    price: 299,
    quantity: '600 ml · insulated',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'soft-study-cushion',
    categoryId: 'room-reset',
    name: 'Soft Study Cushion',
    price: 449,
    quantity: '40 × 40 cm',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'warm-desk-light',
    categoryId: 'room-reset',
    name: 'Warm Desk Light',
    price: 699,
    quantity: 'USB · 3 brightness modes',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  },
];
