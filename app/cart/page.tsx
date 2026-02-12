'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Leaf, Trash2, Plus, Minus, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [subtotal, setSubtotal] = useState(0);

  // Charger le panier depuis localStorage
  useEffect(() => {
    const cart = localStorage.getItem('cart');
    if (cart) {
      const items = JSON.parse(cart);
      setCartItems(items);
      const total = items.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0);
      setSubtotal(total);
    }
  }, []);

  // Mettre à jour la quantité
  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    const updated = cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    
    const total = updated.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0);
    setSubtotal(total);
  };

  // Supprimer un article
  const removeItem = (id: number) => {
    const updated = cartItems.filter(item => item.id !== id);
    setCartItems(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    
    const total = updated.reduce((acc: number, item: CartItem) => acc + (item.price * item.quantity), 0);
    setSubtotal(total);
  };

  // Panier vide
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-white pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-4xl font-serif text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Discover our natural skincare collection</p>
          <Link href="/products">
            <button className="bg-green-600 text-white px-8 py-4 rounded-full font-medium hover:bg-green-700 transition-all">
              Shop Now
            </button>
          </Link>
        </div>
      </main>
    );
  }

  // Panier avec articles
  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-serif text-gray-900 mb-8">Shopping Cart</h1>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item: CartItem) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm p-6 flex gap-6"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-green-600 opacity-50" />
                </div>
                
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                      <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-gray-200 rounded-full">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-green-600"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-medium text-gray-900">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-green-600"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-lg font-semibold text-gray-900">
                      ${item.price * item.quantity}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-32">
              <h2 className="text-xl font-serif text-gray-900 mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="border-t border-gray-100 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-semibold text-gray-900">
                    <span>Total</span>
                    <span>${subtotal}</span>
                  </div>
                </div>
              </div>
              
              <Link href="/checkout">
                <button className="w-full bg-green-600 text-white px-6 py-4 rounded-xl font-medium hover:bg-green-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  Proceed to Checkout
                  <ChevronRight className="w-5 h-5" />
                </button>
              </Link>
              
              <Link href="/products">
                <button className="w-full mt-4 px-6 py-4 text-gray-600 hover:text-green-600 transition-colors">
                  Continue Shopping
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}