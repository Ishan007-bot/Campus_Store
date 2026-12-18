import type { Category } from '../types/category';

// A9 temporary checkpoint: IDs match the seeded Supabase category IDs so the
// category screen's local lookup works for IDs coming from the live Home list.
// Removed in A10, when all catalogue data comes from Supabase.

export const categories: Category[] = [
  {
    id: '9',
    name: 'Lecture Kit',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '10',
    name: 'Snack Break',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '11',
    name: 'Study Setup',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '12',
    name: 'Bottle Bar',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '8',
    name: 'Room Reset',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
  },
];
