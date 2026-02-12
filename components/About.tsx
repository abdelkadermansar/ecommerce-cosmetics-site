'use client';

import { motion } from 'framer-motion';
import { Flower2, Leaf, Sparkles, Droplet, Shield, Award, Users, Globe2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const stats = [
  { icon: <Leaf />, value: '100%', label: 'Natural ingredients' },
  { icon: <Users />, value: '15K+', label: 'Happy customers' },
  { icon: <Award />, value: '25+', label: 'International awards' },
  { icon: <Globe2 />, value: '30+', label: 'Countries' },
];

const features = [
  {
    icon: <Flower2 className="w-6 h-6" />,
    title: 'Traditional Knowledge',
    description: 'Inspired by First Nations pharmacopoeia, passed down through generations'
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Scientifically Proven',
    description: 'All benefits confirmed by modern scientific research'
  },
  {
    icon: <Droplet className="w-6 h-6" />,
    title: '100% Natural',
    description: 'Pure ingredients, no synthetic additives or preservatives'
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Mind & Body',
    description: 'Holistic care for your physical and mental wellbeing'
  }
];

const mediaLogos = [
  { name: 'VOGUE', class: 'font-serif italic tracking-wider' },
  { name: 'Forbes', class: 'font-serif font-bold' },
  { name: 'THOUGHT CATALOG', class: 'text-sm tracking-widest' },
  { name: "Women'sHealth", class: 'font-sans font-light' },
  { name: 'WWD', class: 'font-mono tracking-tight' }
];

export default function About() {
  return (
    <section className="relative py-32 bg-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-amber-100/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-[500px] h-[500px] bg-green-100/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* LEFT COLUMN - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <span className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Leaf className="w-4 h-4" />
              Indigenous-owned • Since 2012
            </span>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 mb-8 leading-tight">
              Rooted in tradition,<br />
              <span className="text-green-700 italic">proven by science</span>
            </h2>

            {/* Description */}
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed mb-10">
              <p className="font-light">
                <span className="font-semibold text-gray-900">Velvety</span> is an indigenous company that specializes in the manufacture and development of facial and skincare products using the medicinal properties of the traditional First Nations pharmacopoeia, with a concern for sustainable development.
              </p>
              <p className="text-gray-600 border-l-4 border-green-500 pl-6 py-2 bg-green-50/50 rounded-r-2xl">
                The products offered, whose benefits have been scientifically confirmed, are 100% natural and allow you to take care of your body and mind: calming teas, energizing infusions, anti-inflammatory essential oils, anti-age soaps and creams, and more.
              </p>
            </div>

            {/* Key features grid */}
            <div className="grid grid-cols-2 gap-6 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-3"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-700">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{feature.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-600 text-white px-8 py-4 rounded-full font-medium hover:bg-green-700 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group"
                >
                  Discover our story
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </motion.button>
              </Link>
              <Link href="/ingredients">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full font-medium hover:bg-green-50 transition-all"
                >
                  Our ingredients
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - Stats & Media */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center text-green-700 mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Featured in section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-gray-50 rounded-3xl p-8"
            >
              <span className="text-sm uppercase tracking-[0.2em] text-gray-400 mb-6 block">
                As seen in
              </span>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {mediaLogos.map((logo, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-center"
                  >
                    <span className={`text-gray-800 ${logo.class}`}>
                      {logo.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-gray-600">ECOCERT Certified</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-gray-600">Cruelty Free</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-gray-600">Vegan Society</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sustainability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-gradient-to-br from-green-900 to-emerald-900 rounded-3xl p-8 text-white"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Globe2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Commitment to sustainable development</h4>
                  <p className="text-white/80 text-sm leading-relaxed">
                    We work in harmony with nature, using traditional knowledge to create products that respect both people and the planet. 100% biodegradable packaging, fair trade ingredients, and regenerative farming practices.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}