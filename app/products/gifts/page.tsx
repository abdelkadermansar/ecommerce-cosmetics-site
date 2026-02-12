'use client';

import CategoryPage from '@/components/CategoryPage';

const giftsProducts = [
  { id: 11, name: 'RITUAL SET', price: 65, rating: 5.0, reviews: 34, badge: 'Gift', description: 'Complete skincare ritual with 3 products' },
  { id: 12, name: 'ESSENTIALS', price: 45, rating: 4.8, reviews: 56, badge: 'Value', description: 'Starter kit with 4 essential products' },
  { id: 13, name: 'LUXURY', price: 89, rating: 4.9, reviews: 28, description: 'Premium gift set with 5 full-size products' },
];

export default function GiftsPage() {
  return (
    <CategoryPage
      title="Gift Sets"
      description="Share the gift of traditional wellness"
      products={giftsProducts}
      category="gifts"
      heroImage="gifts"
    />
  );
}