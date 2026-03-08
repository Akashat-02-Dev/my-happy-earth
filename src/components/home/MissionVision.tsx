"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Leaf, Globe, Heart, Recycle, ShieldCheck, Lightbulb, ArrowRight } from "lucide-react";
import { useRef } from "react";

export default function MissionVision() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section className="py-32 bg-background overflow-hidden relative" ref={containerRef}>
      {/* Background Decorative Elements */}
      <motion.div style={{ y: y1 }} className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <motion.div style={{ y: y2 }} className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold tracking-wider uppercase text-sm mb-6"
          >
            Our Purpose
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-text-main mb-6 leading-tight"
          >
            Mission & Vision
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-text-muted leading-relaxed"
          >
            We’re not just selling products; we’re cultivating a movement. A movement towards a world where waste is a resource and sustainability is the standard.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[minmax(350px,auto)]">
          {/* Card 1: Large Mission Statement */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 bg-white rounded-[2.5rem] p-10 md:p-12 shadow-sm border border-gray-100 flex flex-col justify-center relative overflow-hidden group hover:shadow-xl transition-all duration-500"
          >
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform duration-700 group-hover:scale-125" />
            <div className="relative z-10">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110 shadow-sm">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-text-main mb-6">Our Mission</h3>
              <p className="text-xl text-text-muted leading-relaxed max-w-2xl">
                To empower individuals and communities to embrace a zero-waste lifestyle by providing accessible, stylish, and high-quality sustainable alternatives to everyday products.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Visual/Icon */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#2E9CCA] rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-white text-center relative overflow-hidden group shadow-lg shadow-blue-200"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
             
             <Recycle className="w-32 h-32 text-white/90 mb-8 transition-all duration-700 group-hover:rotate-180 group-hover:scale-110 drop-shadow-md" />
             <h3 className="text-3xl font-bold relative z-10">Circular Economy</h3>
             <p className="text-blue-100 mt-4 relative z-10 font-medium">Closing the loop on waste</p>
          </motion.div>

          {/* Card 3: Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[2.5rem] p-10 md:p-12 shadow-sm border border-gray-100 flex flex-col justify-center relative overflow-hidden group hover:shadow-xl transition-all duration-500"
          >
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:scale-125" />
             <div className="relative z-10">
                <div className="w-16 h-16 bg-highlight/10 rounded-2xl flex items-center justify-center text-highlight mb-8 transition-all duration-300 group-hover:bg-highlight group-hover:text-white group-hover:scale-110 shadow-sm">
                  <Leaf className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold text-text-main mb-6">Our Vision</h3>
                <p className="text-lg text-text-muted leading-relaxed">
                  A planet where nature and humanity thrive in harmony, free from the burden of plastic pollution.
                </p>
             </div>
          </motion.div>

          {/* Card 4: Values - Enhanced UI/UX */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-[2.5rem] p-10 md:p-14 flex flex-col justify-center relative overflow-hidden group shadow-2xl shadow-gray-200"
          >
             {/* Abstract Shapes */}
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-700/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-gray-700/40 transition-colors duration-500" />
             <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:bg-primary/20 transition-colors duration-500" />
             
             <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 h-full">
                <div className="max-w-md">
                   <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-8 transition-transform group-hover:scale-110 duration-300 backdrop-blur-sm border border-white/10 shadow-lg shadow-black/20">
                      <Heart className="w-8 h-8 fill-white/20" />
                   </div>
                   <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Values</h3>
                   <p className="text-gray-400 text-lg leading-relaxed mb-8">
                     The principles that guide every decision we make, from sourcing to shipping. We believe in transparency, ethical practices, and continuous improvement.
                   </p>
                   <motion.button 
                     whileHover={{ x: 5 }}
                     className="flex items-center text-white font-semibold group/btn px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl backdrop-blur-sm border border-white/10 transition-all"
                   >
                     Learn more about us <ArrowRight className="w-5 h-5 ml-2 transition-transform" />
                   </motion.button>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full lg:w-auto">
                   <motion.div 
                     whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
                     className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10 transition-all duration-300 cursor-default group/item shadow-lg shadow-black/10 sm:translate-y-8"
                   >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-xl text-secondary border border-secondary/20 group-hover/item:scale-110 transition-transform shadow-inner shadow-secondary/5">
                          <Lightbulb className="w-6 h-6" />
                        </div>
                        <span className="block text-white font-bold text-lg tracking-wide">Innovation</span>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        We are constantly researching and developing better solutions to minimize environmental impact without compromising quality.
                      </p>
                   </motion.div>
                   
                   <motion.div 
                     whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
                     className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10 transition-all duration-300 cursor-default group/item shadow-lg shadow-black/10 sm:translate-y-8"
                   >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl text-primary border border-primary/20 group-hover/item:scale-110 transition-transform shadow-inner shadow-primary/5">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <span className="block text-white font-bold text-lg tracking-wide">Integrity</span>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        We prioritize transparent sourcing and honest pricing, ensuring you know exactly what goes into every product.
                      </p>
                   </motion.div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
