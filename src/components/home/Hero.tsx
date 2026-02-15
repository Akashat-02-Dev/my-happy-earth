"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-background">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          style={{ y, opacity }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 0.2, duration: 0.8 }}
             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-md border border-white/20 shadow-sm mb-8"
          >
             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
             <span className="text-sm font-medium text-text-muted">New Collection Available</span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-text-main mb-8 leading-[1.1]">
            Repurpose. <span className="text-primary">Recycle.</span> Reuse.
          </h1>
          <p className="text-xl md:text-2xl text-text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
            Transforming waste into wonder. Join us in building a sustainable future for our planet, one step at a time.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              href="/products" 
              className="group px-8 py-4 bg-primary text-white rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 hover:shadow-primary/40 flex items-center gap-2"
            >
              Explore Products
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/enquiry" 
              className="px-8 py-4 bg-white text-text-main border border-gray-200 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 hover:bg-gray-50 shadow-sm hover:shadow-md"
            >
              Partner With Us
            </Link>
          </div>
        </motion.div>
        
        {/* Floating Elements Animation - Enhanced */}
        <motion.div
          className="absolute -z-10 top-1/4 left-10 lg:left-20 w-32 h-32 glass rounded-3xl rotate-12 flex items-center justify-center"
          animate={{ 
            y: [0, -30, 0],
            rotate: [12, 24, 12]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        >
           <span className="text-6xl">🌿</span>
        </motion.div>
        
        <motion.div
          className="absolute -z-10 bottom-1/4 right-10 lg:right-20 w-40 h-40 glass rounded-full flex items-center justify-center"
          animate={{ 
            y: [0, 40, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        >
           <span className="text-6xl">💧</span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
         <div className="w-6 h-10 border-2 border-text-muted/30 rounded-full p-1">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-text-muted/50 rounded-full mx-auto"
            />
         </div>
      </motion.div>
    </section>
  );
}
