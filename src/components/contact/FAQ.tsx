"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What makes your products eco-friendly?",
    answer: "Our products are made from 100% sustainable materials, such as recycled stainless steel, bamboo, and organic cotton. We prioritize durability and reusability to minimize waste."
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to over 50 countries. All international shipments are carbon-offset to ensure a minimal environmental footprint."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day satisfaction guarantee. If you're not happy with your purchase, you can return it for a full refund or exchange. We even cover the return shipping!"
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is shipped, you will receive a tracking number via email. You can use this number to track your package's journey to your doorstep."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <HelpCircle className="w-5 h-5" />
        </div>
        <h3 className="text-2xl font-bold text-text-main">Frequently Asked Questions</h3>
      </div>
      
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`border rounded-2xl overflow-hidden bg-white transition-all duration-300 ${
              openIndex === index 
                ? "border-primary/30 shadow-md ring-4 ring-primary/5" 
                : "border-gray-100 shadow-sm hover:border-gray-200"
            }`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left"
            >
              <span className={`font-bold text-lg transition-colors ${
                openIndex === index ? "text-primary" : "text-text-main"
              }`}>
                {faq.question}
              </span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                 openIndex === index ? "bg-primary text-white" : "bg-gray-100 text-text-muted"
              }`}>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </div>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="p-6 pt-0 text-text-muted leading-relaxed border-t border-gray-50/50">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
