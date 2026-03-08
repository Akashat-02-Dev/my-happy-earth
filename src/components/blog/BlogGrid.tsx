"use client";

import { BlogPost } from "@/types/blog";
import { blogService } from "@/services/blogService";
import { useState, useEffect } from "react";
import BlogCard from "./BlogCard";
import BlogModal from "./BlogModal";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function BlogGrid() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Fetch posts on mount
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await blogService.getAllPosts();
        setPosts(data);
      } catch (error) {
        console.error("Failed to fetch blog posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post);
  };

  const handleCloseModal = () => {
    setSelectedPost(null);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-text-muted font-medium">Loading articles...</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <BlogCard post={post} onClick={handlePostClick} />
          </motion.div>
        ))}
      </div>

      <BlogModal 
        post={selectedPost} 
        isOpen={!!selectedPost} 
        onClose={handleCloseModal} 
      />
    </>
  );
}
