"use client";

import { BlogPost } from "@/types/blog";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

interface BlogModalProps {
  post: BlogPost | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BlogModal({ post, isOpen, onClose }: BlogModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!post) return null;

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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-8"
          >
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative scrollbar-hide"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-text-main hover:bg-white hover:text-primary transition-colors shadow-sm border border-gray-100"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Hero Image */}
              <div className="relative w-full h-64 md:h-96">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Title Overlay (Mobile/Tablet) */}
                <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full text-white">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-3 py-1 rounded-full bg-primary/90 text-white text-xs font-semibold backdrop-blur-md border border-white/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-4 drop-shadow-md">
                    {post.title}
                  </h2>
                  <div className="flex items-center gap-4 text-sm md:text-base text-white/90 font-medium">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 md:p-10">
                {/* Author Info */}
                <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-primary/20">
                      <Image 
                        src={post.author.avatar} 
                        alt={post.author.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-text-main text-sm md:text-base">{post.author.name}</p>
                      <p className="text-xs md:text-sm text-text-muted">{post.author.role}</p>
                    </div>
                  </div>
                  
                  {post.linkedinUrl && (
                    <Link
                      href={post.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-[#0077b5]/10 text-[#0077b5] rounded-full text-sm font-semibold hover:bg-[#0077b5] hover:text-white transition-all duration-300"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span className="hidden md:inline">View on LinkedIn</span>
                    </Link>
                  )}
                </div>

                {/* Article Content */}
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-text-main prose-p:text-text-muted prose-strong:text-text-main prose-li:text-text-muted"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Footer Action */}
                <div className="mt-12 pt-8 border-t border-gray-100 flex justify-center">
                   <button 
                     onClick={onClose}
                     className="px-8 py-3 bg-gray-100 hover:bg-gray-200 text-text-main font-bold rounded-full transition-colors"
                   >
                     Close Article
                   </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
