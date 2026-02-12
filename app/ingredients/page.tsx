'use client';

import { motion } from 'framer-motion';
import { Leaf, Flower2, Trees, Droplet, Sparkles, Shield, ChevronRight } from 'lucide-react';
import Link from 'next/link';

const ingredients = [
  {
    name: "Chicori",
    scientific: "Cichorium intybus",
    benefits: ["Hydrating", "Soothing", "Anti-inflammatory"],
    description: "Traditional First Nations herb used for centuries to calm and nourish the skin.",
    icon: <Flower2 className="w-6 h-6" />
  },
  {
    name: "Sage",
    scientific: "Salvia officinalis",
    benefits: ["Purifying", "Antioxidant", "Healing"],
    description: "Sacred cleansing plant, known for its powerful antimicrobial properties.",
    icon: <Leaf className="w-6 h-6" />
  },
  {
    name: "Cedar",
    scientific: "Thuja plicata",
    benefits: ["Protective", "Strengthening", "Grounding"],
    description: "The 'Tree of Life' - protects and revitalizes tired skin.",
    icon: <Trees className="w-6 h-6" />
  },
  {
    name: "Sweetgrass",
    scientific: "Hierochloe odorata",
    benefits: ["Calming", "Nourishing", "Balancing"],
    description: "Sacred grass that brings peace and harmony to the skin.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    name: "Pine",
    scientific: "Pinus sylvestris",
    benefits: ["Invigorating", "Cleansing", "Refreshing"],
    description: "Forest essence that awakens and purifies the senses.",
    icon: <Trees className="w-6 h-6" />
  },
  {
    name: "Lavender",
    scientific: "Lavandula angustifolia",
    benefits: ["Relaxing", "Healing", "Balancing"],
    description: "Gentle flower that soothes both mind and skin.",
    icon: <Flower2 className="w-6 h-6" />
  }
];

export default function IngredientsPage() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-20">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-amber-900 to-green-900 text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
              <Leaf className="w-4 h-4" />
              Traditional First Nations Pharmacopoeia
            </span>
            <h1 className="text-5xl md:text-6xl font-serif mb-6">
              Sacred Ingredients
            </h1>
            <p className="text-white/90 text-xl max-w-3xl mx-auto">
              Each plant is ethically harvested from traditional territories, respecting ancient protocols and ensuring sustainability for generations to come.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ingredients Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ingredients.map((ingredient, index) => (
              <motion.div
                key={ingredient.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-8 border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-green-700 mb-6 group-hover:scale-110 transition-transform">
                  {ingredient.icon}
                </div>
                
                <h3 className="text-2xl font-serif text-gray-900 mb-2">{ingredient.name}</h3>
                <p className="text-sm text-green-600 italic mb-4">{ingredient.scientific}</p>
                <p className="text-gray-600 mb-6">{ingredient.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {ingredient.benefits.map((benefit) => (
                    <span key={benefit} className="px-3 py-1 bg-green-50 text-green-700 text-xs rounded-full">
                      {benefit}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif text-gray-900 mb-4">Our Certifications</h2>
            <p className="text-gray-600">Committed to purity, transparency, and ethical practices</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { name: "ECOCERT", desc: "Organic Certified" },
              { name: "COSMOS", desc: "Natural Cosmetic" },
              { name: "Leaping Bunny", desc: "Cruelty Free" },
              { name: "Vegan Society", desc: "100% Vegan" },
              { name: "Fair Trade", desc: "Ethical Sourcing" }
            ].map((cert) => (
              <div key={cert.name} className="bg-white px-8 py-4 rounded-full shadow-md">
                <span className="font-semibold text-gray-900">{cert.name}</span>
                <span className="text-sm text-gray-500 ml-2">{cert.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}