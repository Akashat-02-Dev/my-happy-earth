import BlogGrid from "@/components/blog/BlogGrid";

export const metadata = {
  title: "Blogs | My Happy Earth",
  description: "Read our latest articles on sustainability, eco-friendly innovations, and community stories.",
};

export default function BlogsPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      {/* Background Decorative Blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm">
             <span className="text-sm font-semibold text-secondary tracking-wide uppercase">Our Stories</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6 tracking-tight">
            Latest from the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Blog</span>
          </h1>
          <p className="text-xl text-text-muted leading-relaxed">
            Insights, updates, and stories about our journey towards a more sustainable future.
          </p>
        </div>

        {/* Blog Grid */}
        <BlogGrid />
      </div>
    </div>
  );
}
