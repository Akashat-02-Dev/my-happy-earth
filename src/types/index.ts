export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  category: string;
  isFeatured: boolean;
}

export interface Enquiry {
  id: string;
  customerName: string;
  email: string;
  type: 'general' | 'product_specific';
  productId?: string;
  message: string;
  timestamp: unknown; // We'll use Firestore Timestamp type when using it
}
