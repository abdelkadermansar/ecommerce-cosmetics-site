'use client';

import { Package, ChevronRight, Leaf, Calendar, MapPin, CreditCard } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const orders = [
  {
    id: 'ORD-2024-001',
    date: '2024-02-15',
    total: 65.00,
    status: 'Delivered',
    items: [
      { name: 'RITUAL SET', quantity: 1, price: 65 }
    ],
    tracking: 'TRK123456789'
  },
  {
    id: 'ORD-2024-002',
    date: '2024-01-28',
    total: 43.00,
    status: 'Shipped',
    items: [
      { name: 'CHICORI', quantity: 1, price: 20 },
      { name: 'LAVENDER', quantity: 1, price: 16 },
      { name: 'PINE', quantity: 1, price: 15 }
    ],
    tracking: 'TRK987654321'
  },
  {
    id: 'ORD-2024-003',
    date: '2024-01-10',
    total: 89.00,
    status: 'Processing',
    items: [
      { name: 'LUXURY', quantity: 1, price: 89 }
    ],
    tracking: 'TRK456789123'
  }
];

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif text-gray-900 mb-2">My Orders</h1>
          <p className="text-gray-600">Track and manage your orders</p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-32">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
                  <Package className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
                </div>
              </div>
              
              <nav className="space-y-1">
                <Link href="/account" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Profile
                </Link>
                <Link href="/account/orders" className="flex items-center gap-3 px-4 py-3 bg-green-50 text-green-600 rounded-xl font-medium">
                  <Package className="w-5 h-5" />
                  Orders
                </Link>
                <Link href="/account/wishlist" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Wishlist
                </Link>
                <Link href="/account/addresses" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-xl transition-colors">
                  <MapPin className="w-5 h-5" />
                  Addresses
                </Link>
              </nav>
              
              <button className="w-full flex items-center justify-center gap-2 mt-6 px-4 py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sign Out
              </button>
            </div>
          </div>
          
          {/* Orders List - CORRIGÉ */}
          <div className="md:col-span-3">
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-all">
                  <div className="flex flex-wrap justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{order.id}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      
                      {/* CORRIGÉ - className et structure */}
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(order.date).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <CreditCard className="w-4 h-4" />
                          ${order.total}
                        </span>
                      </div>
                    </div>
                    
                    {/* CORRIGÉ - Bouton View Details */}
                    <button
                      onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                      className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center gap-1"
                    >
                      View Details
                      <ChevronRight className={`w-4 h-4 transition-transform ${
                        selectedOrder === order.id ? 'rotate-90' : ''
                      }`} />
                    </button>
                  </div>
                  
                  {/* Order Items */}
                  {selectedOrder === order.id && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="space-y-3">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
                                <Leaf className="w-5 h-5 text-green-600 opacity-70" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{item.name}</p>
                                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                              </div>
                            </div>
                            <span className="font-medium text-gray-900">${item.price}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-500">Tracking Number</p>
                          <p className="font-mono text-sm text-gray-900">{order.tracking}</p>
                        </div>
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                          Track Order
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}