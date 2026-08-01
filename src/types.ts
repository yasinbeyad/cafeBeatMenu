export interface Product {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  description: string;
  price: number; // Original price in Tomans
  discountPrice?: number; // Discounted price in Tomans if on offer
  image: string;
  rating?: number;
  popular?: boolean;
  isNew?: boolean;
  isOffer?: boolean;
  tags?: string[];
  prepTime?: string; // e.g. "۱۰ دقیقه"
  calories?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name or identifier
  description?: string;
  count?: number;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions?: {
    milk?: string;
    sweetness?: string;
    size?: string;
    extras?: string[];
  };
  itemNote?: string;
  totalPrice: number;
}

export interface CafeInfo {
  name: string;
  tagline: string;
  logo: string;
  address: string;
  phone: string;
  wifiName: string;
  wifiPass: string;
  instagram: string;
  workingHours: string;
  tableCount: number;
}
