'use client';

import CategoryPage from '@/components/CategoryPage';

const bodyProducts = [
  { id: 5, name: 'CEDAR', price: 18, rating: 4.6, reviews: 92, description: 'Nourishing body lotion with cedar extract' },
  { id: 6, name: 'SWEETGRASS', price: 22, rating: 4.8, reviews: 78, badge: 'Eco', description: 'Soothing body butter for sensitive skin' },
  { id: 7, name: 'BIRCH', price: 19, rating: 4.5, reviews: 45, description: 'Exfoliating body scrub with birch bark' },
];

export default function BodyPage() {
  return (
    <CategoryPage
      title="Body Care"
      description="Honor your body with our sacred forest ingredients"
      products={bodyProducts}
      category="body"
      heroImage="body"
    />
  );
}