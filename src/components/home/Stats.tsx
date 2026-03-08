"use client";

import { motion, useInView, useSpring, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { label: "Products Recycled", value: 15000, suffix: "+", icon: "♻️", color: "text-green-600", bg: "bg-green-50" },
  { label: "Trees Planted", value: 2400, suffix: "+", icon: "🌳", color: "text-emerald-600", bg: "bg-emerald-50" },
  { label: "Plastic Diverted", value: 5000, suffix: "kg", icon: "🌊", color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Happy Customers", value: 10000, suffix: "+", icon: "😊", color: "text-yellow-600", bg: "bg-yellow-50" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, value, count]);

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function Stats() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-24 bg-white relative overflow-hidden" ref={containerRef}>
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group text-center p-8 rounded-[2rem] bg-white border border-gray-100 hover:border-primary/20 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl ${stat.bg} flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>
              <h3 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-3 ${stat.color}`}>
                <Counter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-text-muted font-medium text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
