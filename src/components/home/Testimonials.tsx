"use client";

import { motion } from "framer-motion";
import { Star, Quote, Sparkles } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Eco Activist",
    title: "A Game Changer for Daily Habits",
    content: "My Happy Earth has completely transformed how I view daily essentials. The water bottle is not only beautiful but incredibly durable. I've dropped it countless times and it still looks brand new. Highly recommend to anyone starting their eco journey!",
    avatar: "S",
    color: "bg-green-100 text-green-700",
    delay: 0
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Architect",
    title: "Design Meets Sustainability",
    content: "The design philosophy aligns perfectly with modern sustainable architecture. Minimalist, functional, and deeply respectful of materials. It's rare to find products that don't compromise on aesthetics for the sake of sustainability.",
    avatar: "M",
    color: "bg-blue-100 text-blue-700",
    delay: 0.2
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "University Student",
    title: "Budget-Friendly & Eco-Conscious",
    content: "I love the student discount program and the bamboo cutlery set is a lifesaver for campus lunches. No more plastic forks! It feels great to be making a difference without breaking the bank.",
    avatar: "E",
    color: "bg-orange-100 text-orange-700",
    delay: 0.4
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-gray-50/50 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.05, 1],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" 
        />
        <motion.div 
          animate={{ 
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
            rotate: [0, -5, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" 
        />
      </div>

      <div className="container mx-auto px-6">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary tracking-wide uppercase">Community Love</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-text-main mb-6 leading-tight"
          >
            Loved by <span className="text-primary relative inline-block">
              Earth Lovers
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-muted leading-relaxed"
          >
            Join thousands of happy customers who are making a difference, one sustainable choice at a time.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: testimonial.delay, duration: 0.6, type: "spring", stiffness: 50 }}
              className={`group bg-white rounded-[2.5rem] p-8 lg:p-10 shadow-sm border border-gray-100 hover:shadow-2xl hover:shadow-gray-200/50 hover:-translate-y-2 transition-all duration-500 relative flex flex-col h-full ${index === 1 ? 'md:-mt-8 md:mb-8' : ''}`}
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-8 right-8 w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                <Quote className="w-5 h-5 text-gray-300 group-hover:text-primary transition-colors duration-300" />
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-sm" />
                ))}
              </div>

              <h3 className="text-xl font-bold text-text-main mb-4 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                {testimonial.title}
              </h3>
              
              <p className="text-text-muted text-lg mb-8 leading-relaxed flex-grow">
                “{testimonial.content}”
              </p>
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl ${testimonial.color} ring-4 ring-gray-50 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-text-main text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-text-muted font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
