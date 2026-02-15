import ProductGrid from "@/components/products/ProductGrid";

export const metadata = {
  title: "Products | My Happy Earth",
  description: "Explore our collection of sustainable, eco-friendly products.",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-text-main mb-6 tracking-tight">
            Sustainable Collection
          </h1>
          <p className="text-xl text-text-muted">
            Thoughtfully designed products that help you reduce waste and live more harmoniously with nature.
          </p>
        </div>
        
        <ProductGrid />
      </div>
    </div>
  );
}
