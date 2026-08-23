import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  ResortSettings,
  Apartment,
  Room,
  MenuItem,
  FacilityDetails,
  GalleryItem,
  Review,
  Booking,
  FoodOrder,
  OrderItem,
  AdminUser
} from '../types';
import {
  initialSettings,
  initialApartments,
  initialRooms,
  initialMenuItems,
  initialFacilities,
  initialGallery,
  initialReviews,
  initialBookings,
  initialOrders
} from '../data/seedData';
import { api } from '../services/api';

interface CartItem extends OrderItem {}

interface ResortContextType {
  settings: ResortSettings | null;
  apartments: Apartment[];
  rooms: Room[];
  menuItems: MenuItem[];
  facilities: { pool: FacilityDetails; sauna: FacilityDetails } | null;
  gallery: GalleryItem[];
  reviews: Review[];
  bookings: Booking[];
  orders: FoodOrder[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;

  // Cart
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, notes?: string) => void;
  removeFromCart: (menuItemId: string) => void;
  updateCartQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotalCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Booking Modal
  bookingModalItem: Apartment | Room | null;
  setBookingModalItem: (item: Apartment | Room | null) => void;

  // Admin Auth
  adminUser: AdminUser | null;
  isAdminLoggedIn: boolean;
  loginAdmin: (password?: string, email?: string) => Promise<boolean>;
  logoutAdmin: () => void;

  // View state
  activeTab: string;
  setActiveTab: (tab: string) => void;
  showAdminView: boolean;
  setShowAdminView: (show: boolean) => void;
}

const ResortContext = createContext<ResortContextType | undefined>(undefined);

export const ResortProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<ResortSettings | null>(initialSettings);
  const [apartments, setApartments] = useState<Apartment[]>(initialApartments);
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
  const [facilities, setFacilities] = useState<{ pool: FacilityDetails; sauna: FacilityDetails } | null>(initialFacilities);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [orders, setOrders] = useState<FoodOrder[]>(initialOrders);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = sessionStorage.getItem('svr_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Active booking item modal
  const [bookingModalItem, setBookingModalItem] = useState<Apartment | Room | null>(null);

  // Navigation & View
  const [activeTab, setActiveTab] = useState<string>('home');
  const [showAdminView, setShowAdminViewState] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      return path === '/admin' || path.startsWith('/admin/') || hash === '#admin';
    }
    return false;
  });

  const setShowAdminView = useCallback((show: boolean) => {
    setShowAdminViewState(show);
    if (typeof window !== 'undefined') {
      const currentPath = window.location.pathname.toLowerCase();
      if (show) {
        if (currentPath !== '/admin') {
          window.history.pushState({ view: 'admin' }, '', '/admin');
        }
      } else {
        if (currentPath === '/admin' || currentPath.startsWith('/admin/')) {
          window.history.pushState({ view: 'home' }, '', '/');
        }
      }
    }
  }, []);

  // Listen to browser back/forward or manual location events
  useEffect(() => {
    const handleLocationCheck = () => {
      if (typeof window !== 'undefined') {
        const path = window.location.pathname.toLowerCase();
        const hash = window.location.hash.toLowerCase();
        const isAdminRoute = path === '/admin' || path.startsWith('/admin/') || hash === '#admin';
        setShowAdminViewState(isAdminRoute);
      }
    };

    window.addEventListener('popstate', handleLocationCheck);
    return () => window.removeEventListener('popstate', handleLocationCheck);
  }, []);

  // Admin state
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => {
    try {
      const saved = localStorage.getItem('svr_admin_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const isAdminLoggedIn = !!adminUser;

  // Save cart to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem('svr_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  const refreshData = useCallback(async () => {
    try {
      setError(null);
      const [
        settingsRes,
        apartmentsRes,
        roomsRes,
        menuRes,
        facilitiesRes,
        galleryRes,
        reviewsRes,
        bookingsRes,
        ordersRes
      ] = await Promise.all([
        api.getSettings().catch(() => null),
        api.getApartments().catch(() => []),
        api.getRooms().catch(() => []),
        api.getMenuItems().catch(() => []),
        api.getFacilities().catch(() => null),
        api.getGallery().catch(() => []),
        api.getReviews().catch(() => []),
        api.getBookings().catch(() => []),
        api.getOrders().catch(() => [])
      ]);

      if (settingsRes) setSettings(settingsRes);
      if (apartmentsRes) setApartments(apartmentsRes);
      if (roomsRes) setRooms(roomsRes);
      if (menuRes) setMenuItems(menuRes);
      if (facilitiesRes) setFacilities(facilitiesRes);
      if (galleryRes) setGallery(galleryRes);
      if (reviewsRes) setReviews(reviewsRes);
      if (bookingsRes) setBookings(bookingsRes);
      if (ordersRes) setOrders(ordersRes);
    } catch (err: any) {
      console.error('Failed to load resort data:', err);
      setError(err.message || 'Failed to load resort data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshData();

    // Auto-poll every 12 seconds so admin and customer tabs stay fresh in real-time
    const interval = setInterval(() => {
      refreshData();
    }, 12000);

    return () => clearInterval(interval);
  }, [refreshData]);

  // Cart operations
  const addToCart = (item: MenuItem, quantity: number = 1, notes?: string) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(i => i.menuItemId === item.id);
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        if (notes) next[existingIdx].notes = notes;
        return next;
      } else {
        return [
          ...prev,
          {
            menuItemId: item.id,
            name: item.name,
            price: item.price,
            quantity: Math.max(1, quantity),
            image: item.image,
            category: item.category,
            notes
          }
        ];
      }
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (menuItemId: string) => {
    setCart(prev => prev.filter(item => item.menuItemId !== menuItemId));
  };

  const updateCartQuantity = (menuItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(menuItemId);
    } else {
      setCart(prev =>
        prev.map(item =>
          item.menuItemId === menuItemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Admin Auth operations
  const loginAdmin = async (param1?: string, param2?: string): Promise<boolean> => {
    try {
      let email = 'admin@skyviewresort.rw';
      let password = 'skyview2026!';

      if (param1 && param1.includes('@')) {
        email = param1;
        password = param2 || password;
      } else if (param2 && param2.includes('@')) {
        email = param2;
        password = param1 || password;
      } else if (param1) {
        password = param1;
        if (param2) email = param2;
      }

      const res = await api.login(email, password);
      if (res.user) {
        setAdminUser(res.user);
        localStorage.setItem('svr_admin_user', JSON.stringify(res.user));
        return true;
      }
      return false;
    } catch (err) {
      console.error(err);
      return false;
    }
  };

  const logoutAdmin = () => {
    setAdminUser(null);
    localStorage.removeItem('svr_admin_user');
    setShowAdminView(false);
  };

  return (
    <ResortContext.Provider
      value={{
        settings,
        apartments,
        rooms,
        menuItems,
        facilities,
        gallery,
        reviews,
        bookings,
        orders,
        loading,
        error,
        refreshData,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotalCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        bookingModalItem,
        setBookingModalItem,
        adminUser,
        isAdminLoggedIn,
        loginAdmin,
        logoutAdmin,
        activeTab,
        setActiveTab,
        showAdminView,
        setShowAdminView
      }}
    >
      {children}
    </ResortContext.Provider>
  );
};

export const useResort = () => {
  const context = useContext(ResortContext);
  if (!context) {
    throw new Error('useResort must be used within a ResortProvider');
  }
  return context;
};
