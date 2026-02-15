"use client";

import { motion } from "framer-motion";
import { Product } from "@/types";
import { ArrowRight, Search } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <motion.div
      layoutId={`card-${product.id}`}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer border border-gray-100 group"
      whileHover={{ y: -5 }}
      onClick={() => onSelect(product)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-gray-50" />
        
        <motion.div 
          className="w-full h-full relative group-hover:scale-105 transition-transform duration-500 ease-out"
          layoutId={`image-${product.id}`}
        >
          {product.images && product.images.length > 0 ? (
            <Image 
              src={product.images[0]} 
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
             <div className="w-full h-full flex items-center justify-center text-gray-300">
               <span className="text-4xl">🌱</span>
             </div>
          )}
        </motion.div>
        
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-text-main shadow-sm">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <motion.h3 
          layoutId={`title-${product.id}`}
          className="text-xl font-bold text-text-main mb-2"
        >
          {product.name}
        </motion.h3>
        <p className="text-text-muted text-sm line-clamp-2 mb-4">
          {product.shortDescription}
        </p>
        
        <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">
          View Details <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </motion.div>
  );
}
