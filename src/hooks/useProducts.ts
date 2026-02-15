import { useState, useEffect } from "react";
import { Product } from "@/types";
import { mockProducts } from "@/data/products";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        // Try fetching from Firebase first
        // Note: If the collection is empty or doesn't exist, this might return empty
        // For development without a populated DB, we might want to fallback to mock data
        // or just use mock data if ENV var says so.
        
        // For this demo, let's simulate a network request and return mock data
        // unless we explicitly want to use Firebase.
        // Change `true` to `false` to attempt real Firebase fetch
        const USE_MOCK = true; 

        if (USE_MOCK) {
          await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate delay
          setProducts(mockProducts);
        } else {
          const querySnapshot = await getDocs(collection(db, "products"));
          const firebaseProducts: Product[] = [];
          querySnapshot.forEach((doc) => {
            firebaseProducts.push({ id: doc.id, ...doc.data() } as Product);
          });
          
          if (firebaseProducts.length === 0) {
             console.warn("No products found in Firebase, falling back to mock data.");
             setProducts(mockProducts);
          } else {
             setProducts(firebaseProducts);
          }
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products. Please try again later.");
        // Fallback to mock data on error for demo purposes
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return { products, loading, error };
}
