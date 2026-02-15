"use client";

import { motion } from "framer-motion";
import { Product } from "@/types";
import { X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import Image from "next/image";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-8"
      >
        <motion.div
          layoutId={`card-${product.id}`}
          className="bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white/50 backdrop-blur-md rounded-full hover:bg-white transition-colors"
          >
            <X className="w-6 h-6 text-text-main" />
          </button>

          {/* Image Section */}
          <div className="w-full md:w-1/2 bg-gray-50 p-8 flex items-center justify-center relative overflow-hidden min-h-[300px] md:min-h-full">
             {/* Background decoration */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <motion.div 
              layoutId={`image-${product.id}`}
              className="relative w-full h-full min-h-[300px] flex items-center justify-center"
            >
              {product.images && product.images.length > 0 ? (
                <Image 
                  src={product.images[0]} 
                  alt={product.name}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                <span className="text-8xl">🌱</span>
              )}
            </motion.div>
          </div>

          {/* Content Section */}
          <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto custom-scrollbar">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                 <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-text-muted uppercase tracking-wider">
                    {product.category}
                 </span>
                 {product.isFeatured && (
                    <span className="px-3 py-1 bg-highlight/10 text-highlight rounded-full text-xs font-semibold uppercase tracking-wider">
                       Featured
                    </span>
                 )}
              </div>

              <motion.h2 
                layoutId={`title-${product.id}`}
                className="text-3xl md:text-4xl font-bold text-text-main mb-4"
              >
                {product.name}
              </motion.h2>

              <div className="prose prose-lg text-text-muted mb-8">
                <p className="lead">{product.shortDescription}</p>
                <p>{product.fullDescription}</p>
              </div>

              <div className="border-t border-gray-100 pt-8 mt-auto">
                <h3 className="text-lg font-semibold text-text-main mb-4">Specifications</h3>
                <ul className="space-y-2 mb-8 text-sm text-text-muted">
                   <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      Eco-friendly materials
                   </li>
                   <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      Carbon neutral shipping
                   </li>
                   <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary"></span>
                      Handcrafted with care
                   </li>
                </ul>

                <Link 
                  href={`/enquiry?product=${product.id}`}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Enquire About This Product <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
