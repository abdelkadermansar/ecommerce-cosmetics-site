'use client';

import CategoryPage from '@/components/CategoryPage';

const facialProducts = [
  { id: 1, name: 'CHICORI', price: 20, rating: 4.8, reviews: 124, badge: 'Bestseller', description: 'Hydrating facial cream with traditional First Nations herbs' },
  { id: 2, name: 'NOTORIOUS', price: 23, rating: 4.9, reviews: 89, badge: 'New', description: 'Revitalizing serum for radiant skin' },
  { id: 3, name: 'HOLOCENA', price: 20, rating: 4.7, reviews: 156, description: 'Gentle cleansing foam for daily use' },
  { id: 4, name: 'SAGE', price: 28, rating: 4.9, reviews: 67, badge: 'Limited', description: 'Anti-aging cream with wildcrafted sage' },
];

export default function FacialPage() {
  return (
    <CategoryPage
      title="Facial Care"
      description="Nourish your skin with our traditional facial care rituals"
      products={facialProducts}
      category="facial"
      heroImage="facial"
    />
  );
}