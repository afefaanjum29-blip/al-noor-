import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  AbayaCategory,
  AccountProfile,
  CartItem,
  Order,
  PageRoute,
  PolicyKey,
  Product,
  Review,
} from '../types/store';
import { BUSINESS_INFO, INITIAL_REVIEWS, PRODUCTS, SAMPLE_ORDERS } from '../data/catalog';

const STORAGE_KEYS = {
  cart: 'alnoor_cart_v1',
  wishlist: 'alnoor_wishlist_v1',
  orders: 'alnoor_orders_v1',
  reviews: 'alnoor_reviews_v1',
  account: 'alnoor_account_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

const DEFAULT_ACCOUNT: AccountProfile = {
  isSignedIn: false,
  name: '',
  email: '',
  phone: '',
  address: '',
  city: 'Hyderabad',
  state: 'Telangana',
  pincode: '500005',
};

interface PlaceOrderPayload {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: 'UPI' | 'Card' | 'Cash on Delivery';
}

interface StoreContextValue {
  route: PageRoute;
  selectedProductId: string | null;
  selectedCategory: AbayaCategory | 'All';
  searchQuery: string;
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  reviews: Review[];
  account: AccountProfile;
  isCartDrawerOpen: boolean;
  isSearchOpen: boolean;
  activePolicy: PolicyKey;
  toastMessage: string | null;
  lastPlacedOrderId: string | null;
  cartCount: number;
  cartSubtotal: number;
  shippingFee: number;
  cartTotal: number;
  navigate: (
    route: PageRoute,
    options?: { productId?: string; category?: AbayaCategory | 'All'; query?: string }
  ) => void;
  setSelectedCategory: (category: AbayaCategory | 'All') => void;
  setSearchQuery: (query: string) => void;
  setIsCartDrawerOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setActivePolicy: (policy: PolicyKey) => void;
  addToCart: (product: Product, color?: string, size?: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  placeOrder: (payload: PlaceOrderPayload) => Order;
  addReview: (productId: string, authorName: string, location: string, rating: number, comment: string) => void;
  saveAccount: (profile: AccountProfile) => void;
  signOutAccount: () => void;
  showToast: (msg: string) => void;
  getProductById: (id: string) => Product | undefined;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(PRODUCTS[0].id);
  const [selectedCategory, setSelectedCategory] = useState<AbayaCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(STORAGE_KEYS.wishlist, []));
  const [orders, setOrders] = useState<Order[]>(() => readStorage<Order[]>(STORAGE_KEYS.orders, SAMPLE_ORDERS));
  const [reviews, setReviews] = useState<Review[]>(() => readStorage<Review[]>(STORAGE_KEYS.reviews, INITIAL_REVIEWS));
  const [account, setAccount] = useState<AccountProfile>(() =>
    readStorage<AccountProfile>(STORAGE_KEYS.account, DEFAULT_ACCOUNT)
  );
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastPlacedOrderId, setLastPlacedOrderId] = useState<string | null>(null);

  useEffect(() => writeStorage(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.wishlist, wishlist), [wishlist]);
  useEffect(() => writeStorage(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.reviews, reviews), [reviews]);
  useEffect(() => writeStorage(STORAGE_KEYS.account, account), [account]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const navigate = useCallback(
    (
      nextRoute: PageRoute,
      options?: { productId?: string; category?: AbayaCategory | 'All'; query?: string }
    ) => {
      if (options?.productId) setSelectedProductId(options.productId);
      if (options?.category !== undefined) setSelectedCategory(options.category);
      if (options?.query !== undefined) setSearchQuery(options.query);
      if (nextRoute === 'shop' && options?.category === undefined && options?.query === undefined) {
        // preserve current category unless explicitly reset
      }
      setRoute(nextRoute);
      setIsCartDrawerOpen(false);
      setIsSearchOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const addToCart = useCallback(
    (product: Product, color?: string, size?: string, quantity = 1, openDrawer = true) => {
      const chosenColor = color || product.colors[0]?.name || 'Standard';
      const chosenSize = size || product.sizes[0] || '54';
      const key = `${product.id}__${chosenColor}__${chosenSize}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: Math.min(i.quantity + quantity, 10) } : i
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            image: product.image,
            imagePosition: product.imagePosition,
            price: product.price,
            color: chosenColor,
            size: chosenSize,
            quantity,
            sku: product.sku,
          },
        ];
      });

      if (openDrawer) {
        setIsCartDrawerOpen(true);
      } else {
        showToast(`${product.name} added to your bag`);
      }
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Removed from wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast('Saved to wishlist');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );
  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= BUSINESS_INFO.freeShippingThreshold
      ? 0
      : BUSINESS_INFO.standardShippingFee;
  const cartTotal = cartSubtotal + shippingFee;

  const placeOrder = useCallback(
    (payload: PlaceOrderPayload): Order => {
      const randomNum = 1043 + orders.length;
      const now = new Date();
      const est = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000);
      const formatDate = (d: Date) =>
        d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

      const newOrder: Order = {
        id: `AN-2026-${randomNum}`,
        createdAt: formatDate(now),
        estimatedDelivery: formatDate(est),
        status: 'confirmed',
        ...payload,
        items: [...cart],
        subtotal: cartSubtotal,
        shipping: shippingFee,
        total: cartTotal,
        trackingNote: 'Order received at Al-Noor Atelier, Bandlaguda, Hyderabad. Preparing inspection.',
        courier: 'BlueDart Express · Assigned upon dispatch',
      };

      setOrders((prev) => [newOrder, ...prev]);
      setLastPlacedOrderId(newOrder.id);
      setCart([]);
      setAccount((prev) => ({
        ...prev,
        name: prev.name || payload.customerName,
        email: prev.email || payload.email,
        phone: prev.phone || payload.phone,
        address: prev.address || payload.address,
        city: prev.city || payload.city,
        state: prev.state || payload.state,
        pincode: prev.pincode || payload.pincode,
      }));
      showToast(`Order ${newOrder.id} confirmed`);
      return newOrder;
    },
    [cart, cartSubtotal, cartTotal, orders.length, shippingFee, showToast]
  );

  const addReview = useCallback(
    (productId: string, authorName: string, location: string, rating: number, comment: string) => {
      const now = new Date();
      const review: Review = {
        id: `rev-${Date.now()}`,
        productId,
        authorName: authorName.trim(),
        location: location.trim() || 'India',
        rating,
        comment: comment.trim(),
        date: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        verified: true,
      };
      setReviews((prev) => [review, ...prev]);
      showToast('Thank you for sharing your review');
    },
    [showToast]
  );

  const saveAccount = useCallback(
    (profile: AccountProfile) => {
      setAccount(profile);
      showToast('Account details saved');
    },
    [showToast]
  );

  const signOutAccount = useCallback(() => {
    setAccount((prev) => ({ ...prev, isSignedIn: false }));
    showToast('Signed out');
  }, [showToast]);

  const getProductById = useCallback((id: string) => PRODUCTS.find((p) => p.id === id), []);

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      selectedProductId,
      selectedCategory,
      searchQuery,
      cart,
      wishlist,
      orders,
      reviews,
      account,
      isCartDrawerOpen,
      isSearchOpen,
      activePolicy,
      toastMessage,
      lastPlacedOrderId,
      cartCount,
      cartSubtotal,
      shippingFee,
      cartTotal,
      navigate,
      setSelectedCategory,
      setSearchQuery,
      setIsCartDrawerOpen,
      setIsSearchOpen,
      setActivePolicy,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      placeOrder,
      addReview,
      saveAccount,
      signOutAccount,
      showToast,
      getProductById,
    }),
    [
      route,
      selectedProductId,
      selectedCategory,
      searchQuery,
      cart,
      wishlist,
      orders,
      reviews,
      account,
      isCartDrawerOpen,
      isSearchOpen,
      activePolicy,
      toastMessage,
      lastPlacedOrderId,
      cartCount,
      cartSubtotal,
      shippingFee,
      cartTotal,
      navigate,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isInWishlist,
      placeOrder,
      addReview,
      saveAccount,
      signOutAccount,
      showToast,
      getProductById,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
