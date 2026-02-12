'use client';

import { motion } from 'framer-motion';
import { Leaf, Star, ShoppingBag, Heart, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';

// Base de données des produits
const allProducts = {
  1: { id: 1, name: 'CHICORI', price: 20, category: 'facial', rating: 4.8, reviews: 124, badge: 'Bestseller', description: 'Hydrating facial cream', fullDescription: 'Our signature Chicori cream is crafted using wildcrafted chicory root...', ingredients: ['Chicory Root Extract', 'Shea Butter', 'Jojoba Oil'], size: '50ml', benefits: ['Deep hydration', 'Soothing', 'Natural glow'] },
  2: { id: 2, name: 'NOTORIOUS', price: 23, category: 'facial', rating: 4.9, reviews: 89, badge: 'New', description: 'Revitalizing serum', fullDescription: 'Notorious serum combines traditional knowledge with modern science...', ingredients: ['Rosehip Oil', 'Vitamin C', 'Hyaluronic Acid'], size: '30ml', benefits: ['Anti-aging', 'Brightening', 'Firming'] },
  6: { id: 6, name: 'SWEETGRASS', price: 22, category: 'body', rating: 4.8, reviews: 78, badge: 'Eco', description: 'Soothing body butter', fullDescription: 'Sweetgrass is a sacred plant used in Indigenous ceremonies...', ingredients: ['Sweetgrass Infusion', 'Mango Butter', 'Coconut Oil'], size: '150ml', benefits: ['Calms irritation', 'Eczema-friendly', 'Sacred scent'] },
  12: { id: 12, name: 'ESSENTIALS', price: 45, category: 'gifts', rating: 4.8, reviews: 56, badge: 'Value', description: 'Starter kit', fullDescription: 'Perfect for beginners...', ingredients: ['Holocena', 'Cedar', 'Pine', 'Lavender'], size: 'Travel Set', benefits: ['Travel-friendly', 'Variety pack', 'Discover'] },
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const product = allProducts[id as keyof typeof allProducts];
  const [quantity, setQuantity] = useState(1);
  
  if (!product) {
    return (
      <main className="min-h-screen bg-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-serif text-gray-900 mb-6">Product Not Found</h1>
          <Link href="/products">
            <button className="bg-green-600 text-white px-8 py-4 rounded-full font-medium hover:bg-green-700">
              Browse All Products
            </button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-green-600">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/products" className="hover:text-green-600">Products</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>

        {/* Product Detail */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Image */}
          <div className="aspect-square bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl flex items-center justify-center relative">
            <div className="text-center">
              <Leaf className="w-32 h-32 text-green-600 opacity-20 mx-auto mb-4" />
              <span className="text-2xl font-serif text-green-800">{product.name}</span>
            </div>
            
            {/* BADGE CORRIGÉ - Version SIMPLIFIÉE */}
            {product.badge && (
              <span className={`
                absolute top-6 left-6 px-4 py-2 rounded-full text-sm font-medium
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

          {/* Info */}
          <div className="space-y-6">
            <div>
              <span className="text-sm uppercase tracking-[0.2em] text-green-600">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mt-2 mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="text-lg font-medium">{product.rating}</span>
                <span className="text-gray-500">({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="text-4xl font-bold text-gray-900">
              ${product.price}
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.fullDescription}
            </p>

            {/* Bouton Add to Cart */}
            <div className="flex gap-4 pt-4">
              <div className="flex items-center border border-gray-200 rounded-full">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-green-600">
                  -
                </button>
                <span className="w-16 text-center font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-green-600">
                  +
                </button>
              </div>
              
              <button className="flex-1 bg-green-600 text-white px-8 py-4 rounded-full font-medium hover:bg-green-700 flex items-center justify-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
              
              <button className="w-14 h-14 border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:text-red-500">
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}