'use client';

import { motion } from 'framer-motion';
import { Leaf, Flower2, Users, Globe2, Award, Sparkles, Shield, Heart } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 to-emerald-900 text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6">
              <Leaf className="w-4 h-4" />
              Indigenous-owned • Since 2012
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-6">
              Rooted in Tradition
            </h1>
            <p className="text-white/90 text-xl max-w-3xl mx-auto">
              Our story begins with the ancient wisdom of First Nations peoples and their sacred relationship with nature.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif text-gray-900 mb-6">
                Velvety is an indigenous company
              </h2>
              <div className="space-y-6 text-gray-600 text-lg">
                <p>
                  We specialize in the manufacture and development of facial and skincare products using the medicinal properties of the traditional First Nations pharmacopoeia, with a deep concern for sustainable development.
                </p>
                <p className="border-l-4 border-green-500 pl-6 py-2 bg-green-50/50 rounded-r-2xl">
                  Every product we create is a bridge between ancestral knowledge and modern science, honoring the wisdom passed down through generations.
                </p>
                <p>
                  Our ingredients are ethically sourced from traditional territories, working in partnership with Indigenous communities to ensure fair trade and respect for sacred plants.
                </p>
              </div>
              
              <div className="flex gap-4 mt-10">
                <Link href="/products">
                  <button className="bg-green-600 text-white px-8 py-4 rounded-full font-medium hover:bg-green-700 transition-all shadow-lg">
                    Shop Our Collection
                  </button>
                </Link>
                <Link href="/ingredients">
                  <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full font-medium hover:bg-green-50 transition-all">
                    Our Ingredients
                  </button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-12"
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Users className="w-10 h-10 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">15+</div>
                  <div className="text-sm text-gray-600">Indigenous Partners</div>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Flower2 className="w-10 h-10 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">50+</div>
                  <div className="text-sm text-gray-600">Sacred Plants</div>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Award className="w-10 h-10 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">25+</div>
                  <div className="text-sm text-gray-600">International Awards</div>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Globe2 className="w-10 h-10 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900">30+</div>
                  <div className="text-sm text-gray-600">Countries</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-green-600 text-sm tracking-[0.3em] uppercase">Our Commitment</span>
            <h2 className="text-4xl font-serif text-gray-900 mt-4 mb-6">Guided by Ancient Wisdom</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Respect",
                description: "Honoring Indigenous knowledge and traditional territories"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Purity",
                description: "100% natural, no synthetic additives or preservatives"
              },
              {
                icon: <Globe2 className="w-8 h-8" />,
                title: "Sustainability",
                description: "Biodegradable packaging and regenerative farming"
              }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-gray-900 mb-6">Ready to experience natural skincare?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of customers who have discovered the power of traditional First Nations ingredients.
          </p>
          <Link href="/products">
            <button className="bg-green-600 text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-green-700 transition-all shadow-lg hover:shadow-xl">
              Shop Now →
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}