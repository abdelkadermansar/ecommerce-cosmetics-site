'use client';

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Products from "@/components/Products";
import Values from "@/components/Values";
import About from "@/components/About"; // 👈 AJOUTÉ

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* ========== SECTION HERO ========== */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1920"
            alt="Green leaves background"
            fill
            className="object-cover"
            priority
            />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-2xl"
          >
            <span className="text-white/80 text-sm tracking-[0.3em] uppercase mb-4 block">
              Organic Beauty
            </span>
            <h1 className="text-white text-5xl md:text-7xl font-serif leading-tight mb-6">
              Let nature take care of <br />your body and soul
            </h1>
            <p className="text-white/90 text-lg mb-8 max-w-xl">
              100% natural ingredients, certified organic skincare for your daily routine
            </p>
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-gray-900 px-10 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group"
              >
                Shop now 
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </motion.button>
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="w-[30px] h-[50px] rounded-full border-2 border-white/50 flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* ========== SECTION ABOUT ========== */}
      <About /> {/* 👈 AJOUTÉ - Section Histoire/Values */}

      {/* ========== SECTION VALUES ========== */}
      <Values />

      {/* ========== SECTION PRODUCTS ========== */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-green-600 text-sm tracking-[0.3em] uppercase">
              Our Bestsellers
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-4 mb-6">
              Discover our natural skincare collection
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full"></div>
          </div>
          
          <Products />
          
          <div className="text-center mt-16">
            <Link 
              href="/products" 
              className="inline-block border-2 border-green-600 text-green-600 px-10 py-3 rounded-full font-medium hover:bg-green-600 hover:text-white transition-all duration-300"
            >
              View all products
            </Link>
          </div>
        </div>
      </section>

      {/* ========== SECTION NEWSLETTER ========== */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-green-600 text-sm tracking-[0.3em] uppercase">
              Stay connected
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mt-4 mb-6">
              Join our natural beauty community
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Subscribe to receive exclusive offers, skincare tips, and 10% off your first order
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all"
              />
              <button className="bg-green-600 text-white px-8 py-4 rounded-full font-medium hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl">
                Subscribe
              </button>
            </div>
            
            <p className="text-sm text-gray-500 mt-6">
              By subscribing, you agree to our Privacy Policy and consent to receive updates
            </p>
          </motion.div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      
<footer className="bg-gray-900 text-white pt-16 pb-8">
  <div className="max-w-7xl mx-auto px-6">
    {/* Grid 4 colonnes */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-gray-800">
      
      {/* Colonne 1: Velvety + description */}
      <div className="md:col-span-1">
        <h3 className="text-2xl font-serif font-bold mb-6">Velvety</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          Natural and certified organic skincare, inspired by traditional knowledge and nature. 
          Indigenous-owned since 2012.
        </p>
      </div>
      
      {/* Colonne 2: Shop */}
      <div>
        <h4 className="font-semibold mb-6">Shop</h4>
        <ul className="space-y-3 text-gray-400">
          <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
          <li><Link href="/products?filter=bestsellers" className="hover:text-white transition-colors">Bestsellers</Link></li>
          <li><Link href="/products?filter=new" className="hover:text-white transition-colors">New Arrivals</Link></li>
          <li><Link href="/products/gifts" className="hover:text-white transition-colors">Gift Sets</Link></li>
        </ul>
      </div>
      
      {/* Colonne 3: About */}
      <div>
        <h4 className="font-semibold mb-6">About</h4>
        <ul className="space-y-3 text-gray-400">
          <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
          <li><Link href="/ingredients" className="hover:text-white transition-colors">Ingredients</Link></li>
          <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
        </ul>
      </div>
      
      {/* Colonne 4: Espace vide ou contact (optionnel) */}
      <div>
        <h4 className="font-semibold mb-6">Contact</h4>
        <ul className="space-y-3 text-gray-400">
          <li>123 Forest Way</li>
          <li>Vancouver, BC</li>
          <li>Canada</li>
          <li><a href="mailto:hello@velvety.com" className="hover:text-white transition-colors">hello@velvety.com</a></li>
        </ul>
      </div>
    </div>
    
    {/* Copyright */}
    <div className="pt-8 text-center text-gray-500 text-sm">
      © {new Date().getFullYear()} Velvety. All rights reserved. Made with ♥ and traditional knowledge.
    </div>
  </div>
</footer> 
    </main>
  );
}