"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Search } from "lucide-react";
import { useState, useMemo } from "react";
import { PANTONE_COLORS, PantoneColor } from "@/data/pantoneColors";

interface PantoneModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PantoneModal({ isOpen, onClose }: PantoneModalProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    return Array.from(new Set(PANTONE_COLORS.map(c => c.category))).sort();
  }, []);

  const filteredColors = useMemo(() => {
    return PANTONE_COLORS.filter(color => {
      const matchesSearch = color.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            color.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            color.hex.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? color.category === selectedCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopy = (color: PantoneColor) => {
    navigator.clipboard.writeText(color.hex);
    setCopiedColor(color.code);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 md:p-8 border-b border-gray-100 bg-white sticky top-0 z-10 flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Pantone Color Palette</h2>
                    <p className="text-gray-500 mt-1">Browse and copy standard Pantone color codes</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="text" 
                      placeholder="Search by name, code, or hex..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                        selectedCategory === null 
                          ? "bg-gray-900 text-white" 
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      All
                    </button>
                    {categories.map(category => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                          selectedCategory === category
                            ? "bg-gray-900 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Grid */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/50">
                {filteredColors.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                    <Search className="w-12 h-12 mb-4 opacity-20" />
                    <p>No colors found matching your criteria.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {filteredColors.map((color) => (
                      <motion.div
                        key={color.code}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -4 }}
                        className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-all cursor-pointer flex flex-col"
                        onClick={() => handleCopy(color)}
                      >
                        <div 
                          className="h-32 w-full relative"
                          style={{ backgroundColor: color.hex }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10">
                             {copiedColor === color.code ? (
                               <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold text-green-600 shadow-sm">
                                 <Check className="w-3 h-3" /> COPIED
                               </div>
                             ) : (
                               <div className="bg-white/90 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-2 text-xs font-bold text-gray-700 shadow-sm">
                                 <Copy className="w-3 h-3" /> HEX
                               </div>
                             )}
                          </div>
                        </div>
                        <div className="p-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="font-bold text-gray-900 text-sm leading-tight mb-1">{color.name}</h3>
                            <p className="text-xs text-gray-500 font-mono">{color.code}</p>
                          </div>
                          <div className="mt-2 pt-2 border-t border-gray-50 flex justify-between items-center">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{color.category}</span>
                            <span className="text-[10px] font-mono text-gray-400 uppercase">{color.hex}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
