"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Leaf, ChevronRight, Palette } from "lucide-react";
import PantoneModal from "@/components/common/PantoneModal";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isColorModalOpen, setIsColorModalOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || isMobileMenuOpen
            ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 py-4" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <Leaf className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-text-main group-hover:text-primary transition-colors">
              My Happy Earth
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.name}
                  href={link.href} 
                  className={`relative font-medium transition-colors duration-300 ${
                    isActive ? "text-primary" : "text-text-main hover:text-primary"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
            
            {/* Color Picker Button */}
            <button
              onClick={() => setIsColorModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-text-main hover:text-primary hover:bg-primary/5 transition-all font-medium text-sm border border-transparent hover:border-primary/10"
            >
              <Palette className="w-4 h-4" />
              <span>Colors</span>
            </button>
          </div>

          <div className="hidden md:flex items-center">
            <Link
              href="/enquiry"
              className="group relative overflow-hidden bg-primary text-white px-6 py-2.5 rounded-full font-bold transition-all hover:shadow-lg hover:shadow-primary/30 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Enquire Now 
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-green-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-text-main hover:text-primary transition-colors p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </motion.nav>

      <PantoneModal 
        isOpen={isColorModalOpen} 
        onClose={() => setIsColorModalOpen(false)} 
      />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[72px] z-40 bg-white/95 backdrop-blur-xl md:hidden overflow-hidden"
          >
            <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`text-2xl font-bold block py-2 ${
                      pathname === link.href ? "text-primary" : "text-text-main"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.button
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.25 }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsColorModalOpen(true);
                }}
                className="text-2xl font-bold block py-2 text-text-main text-left flex items-center gap-3"
              >
                Colors <Palette className="w-6 h-6 text-primary" />
              </motion.button>

              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-4"
              >
                <Link
                  href="/enquiry"
                  className="inline-flex w-full items-center justify-center bg-primary text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/30 active:scale-95 transition-transform"
                >
                  Enquire Now <ChevronRight className="w-5 h-5 ml-2" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
