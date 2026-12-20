export interface MenuItem {
  id: string;
  name: string;
  category: 'Main Dishes' | 'Starters' | 'Drinks' | 'Desserts';
  priceUZS: number;
  description: string;
  image: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Samarkand Plov',
    category: 'Main Dishes',
    priceUZS: 48000,
    description: 'Traditional slow-cooked rice with tender beef, sweet carrots, chickpeas, and raisins.',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    name: 'Hand-pulled Lagman',
    category: 'Main Dishes',
    priceUZS: 42000,
    description: 'Freshly pulled noodles in a rich aromatic broth with lamb, bell peppers, and herbs.',
    image: 'https://images.unsplash.com/photo-1582878836629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    name: 'Tandoor Samsa (2 pcs)',
    category: 'Starters',
    priceUZS: 24000,
    description: 'Flaky golden pastry baked in a clay tandoor, filled with spiced beef and onions.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    name: 'Achichuk Salad',
    category: 'Starters',
    priceUZS: 18000,
    description: 'Crisp vine tomatoes, thinly sliced sweet onions, fresh basil, and a pinch of chili.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '5',
    name: 'Green Tea Pot',
    category: 'Drinks',
    priceUZS: 15000,
    description: 'Classic fragrant Uzbek green tea served in a traditional ceramic teapot.',
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '6',
    name: 'Honey Chak-Chak',
    category: 'Desserts',
    priceUZS: 28000,
    description: 'Crispy fried dough glazed in warm mountain honey and topped with walnuts.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80',
  },
];

export function formatUZS(amount: number): string {
  return amount.toLocaleString('ru-RU') + ' UZS';
}
