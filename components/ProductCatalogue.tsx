"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  description: string;
  baseImageId: string;
  images: string[];
}

interface ProductCatalogueProps {
  products: Product[];
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-play slideshow continuously
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (product.images.length > 1) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
      }, 2000); // 2s per slide
    }
    return () => clearInterval(interval);
  }, [product.images.length]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group block bg-robo-gray/30 border border-white/5 rounded-2xl overflow-hidden hover:bg-robo-gray/50 hover:border-robo-cyan/30 transition-all duration-300 relative h-full flex flex-col shadow-lg"
    >
      <Link href={`/contact?product=${product.id}`} className="block h-full flex flex-col">
        {/* Aspect Ratio locked container for smart cropping */}
        <div className="relative h-56 w-full overflow-hidden bg-robo-dark">
          <AnimatePresence initial={false}>
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <Image
                src={product.images[currentImageIndex]}
                alt={`${product.name} Image ${currentImageIndex + 1}`}
                fill
                // object-contain preserves the aspect ratio without cropping
                className="object-contain transition-transform duration-[4000ms] ease-out p-2"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-robo-dark via-transparent to-transparent opacity-90 z-0"></div>
          
          {/* Slideshow Progress Indicators */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10">
              {product.images.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === currentImageIndex ? 'w-4 bg-robo-cyan shadow-[0_0_8px_rgba(0,240,255,0.8)]' : 'w-1.5 bg-white/40'}`} 
                />
              ))}
            </div>
          )}
        </div>

        <div className="p-6 flex-1 flex flex-col relative z-10 bg-robo-dark/50">
          <h3 className="font-orbitron text-xl font-bold text-white mb-2 group-hover:text-robo-cyan transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-robo-text/80 line-clamp-3 mb-4 flex-1">
            {product.description}
          </p>
          <p className="text-robo-cyan text-sm font-semibold mt-auto flex items-center">
            Customize Order <span className="ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">→</span>
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProductCatalogue({ products }: ProductCatalogueProps) {
  return (
    <section id="catalogue" className="py-24 bg-robo-dark relative w-full">
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-robo-blue/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-robo-cyan/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Product <span className="text-robo-cyan">Catalogue</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-robo-text/80 text-lg max-w-2xl mx-auto"
          >
            Explore our range of 3D printed products. Hover over any item to view more angles and options!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
