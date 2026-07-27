// Seed menu. In production these documents live in the Firestore `meals`
// collection and are managed from the admin dashboard.
export const seedMeals = [
  {
    id: 'pap-chicken',
    name: 'Pap & Chicken',
    price: 60,
    description: 'Tender chicken served with soft pap.',
    image: '/images/pap-chicken.jpg',
    categories: ['pap', 'chicken'],
    tags: ['Bestseller'],
    available: true,
    prepMinutes: 25,
    kcal: 720,
    order: 1,
  },
  {
    id: 'pap-beef-stew',
    name: 'Pap & Beef Stew',
    price: 60,
    description: 'Slow cooked beef stew served with pap.',
    image: '/images/pap-beef.jpg',
    categories: ['pap', 'beef'],
    tags: ['Hearty'],
    available: true,
    prepMinutes: 30,
    kcal: 780,
    order: 2,
  },
  {
    id: 'rice-chicken',
    name: 'Rice & Chicken',
    price: 60,
    description: 'Fluffy rice with grilled chicken.',
    image: '/images/rice-chicken.jpg',
    categories: ['rice', 'chicken'],
    tags: ['Popular'],
    available: true,
    prepMinutes: 25,
    kcal: 690,
    order: 3,
  },
  {
    id: 'rice-beef-stew',
    name: 'Rice & Beef Stew',
    price: 60,
    description: 'Rice served with rich beef stew.',
    image: '/images/rice-beef.jpg',
    categories: ['rice', 'beef'],
    tags: ['Chef pick'],
    available: true,
    prepMinutes: 30,
    kcal: 750,
    order: 4,
  },
]

export const extras = [
  { id: 'extra-chicken', name: 'Extra Chicken', price: 20, emoji: '🍗' },
  { id: 'extra-beef', name: 'Extra Beef', price: 25, emoji: '🥩' },
  { id: 'extra-pap', name: 'Extra Pap', price: 10, emoji: '🍚' },
  { id: 'extra-rice', name: 'Extra Rice', price: 10, emoji: '🍛' },
  { id: 'cold-drink', name: 'Cold Drink', price: 15, emoji: '🥤' },
  { id: 'water', name: 'Water', price: 10, emoji: '💧' },
]

export const mealFilters = [
  { id: 'all', label: 'All meals' },
  { id: 'pap', label: 'Pap Meals' },
  { id: 'rice', label: 'Rice Meals' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'beef', label: 'Beef' },
]
