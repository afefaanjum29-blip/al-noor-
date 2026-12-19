export type AbayaCategory =
  | 'Premium Arabian Abayas'
  | 'Dubai Style Abayas'
  | 'Turkish Abayas'
  | 'Open Abayas'
  | 'Closed Abayas'
  | 'Embroidered Abayas'
  | 'Party Wear Abayas'
  | 'Everyday Wear Abayas'
  | 'Luxury Black Abayas'
  | 'Hijabs & Accessories';

export type PageRoute =
  | 'home'
  | 'shop'
  | 'new-arrivals'
  | 'collections'
  | 'product'
  | 'about'
  | 'contact'
  | 'cart'
  | 'wishlist'
  | 'account'
  | 'tracking';

export type PolicyKey = 'privacy' | 'terms' | 'shipping' | null;

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  category: AbayaCategory;
  categories: AbayaCategory[];
  price: number;
  compareAtPrice?: number;
  image: string;
  imagePosition?: string;
  gallery: Array<{ src: string; position?: string; caption: string }>;
  colors: ColorOption[];
  sizes: string[];
  description: string;
  fabricDetails: string[];
  careInstructions: string;
  includedItems: string;
  origin: string;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isExclusive?: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  kicker?: string;
}

export interface CollectionCard {
  id: string;
  title: string;
  subtitle: string;
  category: AbayaCategory;
  image: string;
  imagePosition?: string;
  itemCountLabel: string;
}

export interface CartItem {
  key: string; // productId__color__size
  productId: string;
  name: string;
  image: string;
  imagePosition?: string;
  price: number;
  color: string;
  size: string;
  quantity: number;
  sku: string;
}

export interface Review {
  id: string;
  productId: string;
  authorName: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export type OrderStatusStep =
  | 'confirmed'
  | 'tailoring'
  | 'dispatched'
  | 'delivered';

export interface Order {
  id: string;
  createdAt: string;
  estimatedDelivery: string;
  status: OrderStatusStep;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: 'UPI' | 'Card' | 'Cash on Delivery';
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  trackingNote: string;
  courier: string;
}

export interface AccountProfile {
  isSignedIn: boolean;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}
