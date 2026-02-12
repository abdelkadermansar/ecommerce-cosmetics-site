'use client';

import CategoryPage from '@/components/CategoryPage';

const oilsProducts = [
  { id: 8, name: 'PINE', price: 15, rating: 4.7, reviews: 112, description: 'Purifying pine essential oil' },
  { id: 9, name: 'LAVENDER', price: 16, rating: 4.9, reviews: 203, badge: 'Bestseller', description: 'Calming lavender oil for relaxation' },
  { id: 10, name: 'FIR', price: 15, rating: 4.6, reviews: 67, description: 'Invigorating fir needle oil' },
];

export default function OilsPage() {
  return (
    <CategoryPage
      title="Essential Oils"
      description="Ancient aromatherapy wisdom in every drop"
      products={oilsProducts}
      category="oils"
      heroImage="oils"
    />
  );
}