'use client';

import { motion } from 'framer-motion';
import { Leaf, Star } from 'lucide-react';
import Link from 'next/link';

// 1. Interface
interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  badge?: string;
  description: string;
}

interface CategoryPageProps {
  title: string;
  description: string;
  products: Product[];
  category: string;
  heroImage: string;
}

// 2. EXPORT DEFAULT - TRÈS IMPORTANT !
export default function CategoryPage({ 
  title, 
  description, 
  products, 
  category 
}: CategoryPageProps) {
  return (
    <main className="min-h-screen bg-white pt-32 pb-20">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-900 to-emerald-900 text-white py-20">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
              <Leaf className="w-4 h-4" />
              {category.charAt(0).toUpperCase() + category.slice(1)} Collection
            </span>
            <h1 className="text-5xl md:text-6xl font-serif mb-6">{title}</h1>
            <p className="text-white/90 text-xl max-w-2xl mx-auto">{description}</p>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/products/${product.id}`}>
                  <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer">
                    <div className="relative h-64 bg-gradient-to-br from-green-100 to-emerald-100 rounded-t-2xl flex items-center justify-center">
                      <Leaf className="w-16 h-16 text-green-600 opacity-30" />
                      {product.badge && (
                        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${
                          product.badge === 'Bestseller' ? 'bg-amber-500 text-white' :
                          product.badge === 'New' ? 'bg-green-600 text-white' :
                          product.badge === 'Limited' ? 'bg-purple-600 text-white' :
                          product.badge === 'Gift' ? 'bg-pink-600 text-white' :
                          product.badge === 'Eco' ? 'bg-blue-600 text-white' :
                          product.badge === 'Value' ? 'bg-emerald-600 text-white' :
                          'bg-gray-600 text-white'
                        }`}>
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-medium text-gray-900">{product.name}</h3>
                        <span className="text-xl font-semibold text-green-600">${product.price}</span>
                      </div>
                      <p className="text-gray-500 text-sm mb-4">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                          <span className="text-sm font-medium text-gray-700">{product.rating}</span>
                          <span className="text-xs text-gray-500">({product.reviews})</span>
                        </div>
                        <span className="text-sm font-medium text-green-600 group-hover:translate-x-1 transition-transform">
                          View →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}