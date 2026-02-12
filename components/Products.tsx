"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const products = [
  { 
    id: 1,
    name: "CHICORI", 
    price: 20,
    description: "Hydrating facial cream",
    image: "/products/chicori.jpg" // Ajoutez vos images dans /public/products/
  },
  { 
    id: 2,
    name: "NOTORIOUS", 
    price: 23,
    description: "Revitalizing serum",
    image: "/products/notorious.jpg"
  },
  { 
    id: 3,
    name: "HOLOCENA", 
    price: 20,
    description: "Gentle cleansing foam",
    image: "/products/holocena.jpg"
  },
];

export default function Products() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* En-tête */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4">
          Facial and skincare, natural and certified organic
        </h2>
        <div className="w-24 h-1 bg-green-500 mx-auto"></div>
      </div>

      {/* Grille produits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        {products.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: product.id * 0.1 }}
            whileHover={{ y: -8 }}
            className="group bg-[#E3E8DE] rounded-2xl p-6 cursor-pointer hover:shadow-xl transition-all duration-300"
          >
            {/* Image placeholder - à remplacer par vos vraies images */}
            <Link href={`/products/${product.id}`}>
              <div className="relative h-72 w-full bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl mb-6 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                  <span className="text-sm">{product.name}</span>
                </div>
                {/* Quand vous aurez des images :
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                */}
              </div>
            </Link>

            {/* Informations produit */}
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 tracking-wider mb-2">
                {product.name}
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                {product.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-semibold text-green-600">
                  ${product.price}
                </span>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition-colors duration-200"
                >
                  Add to Cart
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bouton voir tous les produits */}
      <div className="text-center mt-16">
        <Link 
          href="/products"
          className="inline-block border-2 border-green-500 text-green-600 px-8 py-3 rounded-full font-medium hover:bg-green-500 hover:text-white transition-colors duration-200"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}