'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Grid3x3, List, ChevronDown, Star, Leaf, ChevronRight } from 'lucide-react';
import Link from 'next/link';

// Tous les produits
const allProducts = [
  // Facial Care
  { id: 1, name: 'CHICORI', price: 20, category: 'facial', rating: 4.8, reviews: 124, badge: 'Bestseller', description: 'Hydrating facial cream with traditional First Nations herbs' },
  { id: 2, name: 'NOTORIOUS', price: 23, category: 'facial', rating: 4.9, reviews: 89, badge: 'New', description: 'Revitalizing serum for radiant skin' },
  { id: 3, name: 'HOLOCENA', price: 20, category: 'facial', rating: 4.7, reviews: 156, description: 'Gentle cleansing foam for daily use' },
  { id: 4, name: 'SAGE', price: 28, category: 'facial', rating: 4.9, reviews: 67, badge: 'Limited', description: 'Anti-aging cream with wildcrafted sage' },
  
  // Body Care
  { id: 5, name: 'CEDAR', price: 18, category: 'body', rating: 4.6, reviews: 92, description: 'Nourishing body lotion with cedar extract' },
  { id: 6, name: 'SWEETGRASS', price: 22, category: 'body', rating: 4.8, reviews: 78, badge: 'Eco', description: 'Soothing body butter for sensitive skin' },
  { id: 7, name: 'BIRCH', price: 19, category: 'body', rating: 4.5, reviews: 45, description: 'Exfoliating body scrub with birch bark' },
  
  // Essential Oils
  { id: 8, name: 'PINE', price: 15, category: 'oils', rating: 4.7, reviews: 112, description: 'Purifying pine essential oil' },
  { id: 9, name: 'LAVENDER', price: 16, category: 'oils', rating: 4.9, reviews: 203, badge: 'Bestseller', description: 'Calming lavender oil for relaxation' },
  { id: 10, name: 'FIR', price: 15, category: 'oils', rating: 4.6, reviews: 67, description: 'Invigorating fir needle oil' },
  
  // Gift Sets
  { id: 11, name: 'RITUAL SET', price: 65, category: 'gifts', rating: 5.0, reviews: 34, badge: 'Gift', description: 'Complete skincare ritual with 3 products' },
  { id: 12, name: 'ESSENTIALS', price: 45, category: 'gifts', rating: 4.8, reviews: 56, badge: 'Value', description: 'Starter kit with 4 essential products' },
  { id: 13, name: 'LUXURY', price: 89, category: 'gifts', rating: 4.9, reviews: 28, description: 'Premium gift set with 5 full-size products' },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');

  // FILTRER les produits par catégorie ET par recherche
  const filteredProducts = allProducts.filter(product => {
    // Filtre par catégorie
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    // Filtre par recherche (insensible à la casse)
    const matchesSearch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  // TRIER les produits
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return b.id - a.id;
      default: return 0;
    }
  });

  // Catégories
  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'facial', name: 'Facial Care' },
    { id: 'body', name: 'Body Care' },
    { id: 'oils', name: 'Essential Oils' },
    { id: 'gifts', name: 'Gift Sets' },
  ];

  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-20">
      {/* Hero avec recherche */}
      <section className="relative bg-gradient-to-br from-green-900 to-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif mb-4">
              Natural Skincare Collection
            </h1>
            
            {/* BARRE DE RECHERCHE - CORRIGÉE */}
            <div className="relative max-w-xl mx-auto mt-8">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filtres et produits */}
      <section className="max-w-7xl mx-auto px-6 -mt-8">
        {/* Categories */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Résultats */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            <span className="font-semibold text-gray-900">{sortedProducts.length}</span> products found
            {searchQuery && <span className="ml-1">for "{searchQuery}"</span>}
          </p>
        </div>

        {/* Grille produits */}
        {sortedProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl">
            <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all cursor-pointer"
                >
                  <div className="relative h-64 bg-gradient-to-br from-green-100 to-emerald-100 rounded-t-2xl flex items-center justify-center">
                    <Leaf className="w-16 h-16 text-green-600 opacity-30" />
                    {product.badge && (
                      <span className={`
                        absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium
                        ${product.badge === 'Bestseller' ? 'bg-amber-500 text-white' : ''}
                        ${product.badge === 'New' ? 'bg-green-600 text-white' : ''}
                        ${product.badge === 'Limited' ? 'bg-purple-600 text-white' : ''}
                        ${product.badge === 'Gift' ? 'bg-pink-600 text-white' : ''}
                        ${product.badge === 'Eco' ? 'bg-emerald-600 text-white' : ''}
                        ${product.badge === 'Value' ? 'bg-emerald-600 text-white' : ''}
                      `}>
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-900">{product.name}</h3>
                      <span className="text-lg font-semibold text-green-600">${product.price}</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                      <span className="text-xs text-gray-500">({product.reviews})</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}