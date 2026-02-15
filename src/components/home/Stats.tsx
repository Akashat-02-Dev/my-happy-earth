"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "Products Recycled", value: "15,000+", icon: "♻️" },
  { label: "Trees Planted", value: "2,400+", icon: "🌳" },
  { label: "Plastic Diverted", value: "5,000kg", icon: "🌊" },
  { label: "Happy Customers", value: "10k+", icon: "😊" },
];

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <h3 className="text-3xl md:text-4xl font-bold text-text-main mb-2">
                {stat.value}
              </h3>
              <p className="text-text-muted font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
