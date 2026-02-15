"use client";

import { motion } from "framer-motion";
import { Leaf, Globe, Heart, Recycle, ShieldCheck, Lightbulb } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-semibold tracking-wider uppercase text-sm"
          >
            Our Purpose
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-text-main mt-4 mb-6"
          >
            Mission & Vision
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-muted"
          >
            We're not just selling products; we're cultivating a movement. A movement towards a world where waste is a resource and sustainability is the standard.
          </motion.p>
        </div>

        {/* Bento Grid - Responsive improvements: 
            - auto-rows-fr allows rows to stretch 
            - min-h-[300px] ensures cards aren't too small 
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
          {/* Card 1: Large Mission Statement */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 min-h-[320px] bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col justify-center relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform duration-700 group-hover:scale-110" />
            <div className="relative z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 transition-transform group-hover:scale-110 duration-300">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-text-main mb-4">Our Mission</h3>
              <p className="text-lg text-text-muted leading-relaxed">
                To empower individuals and communities to embrace a zero-waste lifestyle by providing accessible, stylish, and high-quality sustainable alternatives to everyday products.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Visual/Icon */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="min-h-[320px] bg-[#2E9CCA] rounded-3xl p-8 flex flex-col items-center justify-center text-white text-center relative overflow-hidden group"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
             <Recycle className="w-24 h-24 text-white/80 mb-6 transition-transform duration-500 group-hover:rotate-180" />
             <h3 className="text-2xl font-bold relative z-10">Circular Economy</h3>
          </motion.div>

          {/* Card 3: Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="min-h-[320px] bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col justify-center relative overflow-hidden group"
          >
             <div className="absolute bottom-0 left-0 w-40 h-40 bg-highlight/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2 transition-transform duration-700 group-hover:scale-110" />
             <div className="relative z-10">
                <div className="w-12 h-12 bg-highlight/10 rounded-2xl flex items-center justify-center text-highlight mb-6 transition-transform group-hover:scale-110 duration-300">
                  <Leaf className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-text-main mb-4">Our Vision</h3>
                <p className="text-text-muted">
                  A planet where nature and humanity thrive in harmony, free from the burden of plastic pollution.
                </p>
             </div>
          </motion.div>

          {/* Card 4: Values - Enhanced UI/UX */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 min-h-[320px] bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl p-8 md:p-10 flex flex-col justify-center relative overflow-hidden group"
          >
             {/* Abstract Shapes */}
             <div className="absolute top-0 right-0 w-96 h-96 bg-gray-700/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-gray-700/40 transition-colors duration-500" />
             
             <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 h-full">
                <div className="max-w-md">
                   <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white mb-6 transition-transform group-hover:scale-110 duration-300">
                      <Heart className="w-6 h-6" />
                   </div>
                   <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">Core Values</h3>
                   <p className="text-gray-400 text-lg leading-relaxed">
                     The principles that guide every decision we make, from sourcing to shipping.
                   </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full lg:w-auto">
                   <div className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-default group/item">
                      <div className="flex items-center gap-3 mb-2">
                        <ShieldCheck className="w-5 h-5 text-primary group-hover/item:scale-110 transition-transform" />
                        <span className="block text-white font-bold text-lg">Integrity</span>
                      </div>
                      <span className="text-sm text-gray-400 block">Transparent sourcing & honest pricing</span>
                   </div>
                   <div className="bg-white/5 backdrop-blur-sm p-5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-default group/item">
                      <div className="flex items-center gap-3 mb-2">
                        <Lightbulb className="w-5 h-5 text-secondary group-hover/item:scale-110 transition-transform" />
                        <span className="block text-white font-bold text-lg">Innovation</span>
                      </div>
                      <span className="text-sm text-gray-400 block">Constantly improving for better solutions</span>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
