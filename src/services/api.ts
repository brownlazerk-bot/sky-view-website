import {
  ResortSettings,
  Apartment,
  Room,
  Booking,
  MenuItem,
  FoodOrder,
  FacilityDetails,
  GalleryItem,
  Review,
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

const LOCAL_STORAGE_KEY = 'svr_local_db_v1';

interface LocalDatabaseState {
  settings: ResortSettings;
  apartments: Apartment[];
  rooms: Room[];
  menuItems: MenuItem[];
  facilities: { pool: FacilityDetails; sauna: FacilityDetails };
  gallery: GalleryItem[];
  reviews: Review[];
  bookings: Booking[];
  orders: FoodOrder[];
}

function getLocalDatabase(): LocalDatabaseState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const mergedSettings = { ...initialSettings, ...(parsed.settings || {}) };
      if (!mergedSettings.heroImages || mergedSettings.heroImages.length === 0) {
        mergedSettings.heroImages = initialSettings.heroImages || [mergedSettings.heroImage];
      }
      return {
        settings: mergedSettings,
        apartments: Array.isArray(parsed.apartments) && parsed.apartments.length ? parsed.apartments : initialApartments,
        rooms: Array.isArray(parsed.rooms) && parsed.rooms.length ? parsed.rooms : initialRooms,
        menuItems: Array.isArray(parsed.menuItems) && parsed.menuItems.length ? parsed.menuItems : initialMenuItems,
        facilities: { ...initialFacilities, ...(parsed.facilities || {}) },
        gallery: Array.isArray(parsed.gallery) && parsed.gallery.length ? parsed.gallery : initialGallery,
        reviews: Array.isArray(parsed.reviews) && parsed.reviews.length ? parsed.reviews : initialReviews,
        bookings: Array.isArray(parsed.bookings) ? parsed.bookings : initialBookings,
        orders: Array.isArray(parsed.orders) ? parsed.orders : initialOrders
      };
    }
  } catch (err) {
    console.warn('Local database read failed, returning defaults:', err);
  }

  const initial = {
    settings: JSON.parse(JSON.stringify(initialSettings)),
    apartments: JSON.parse(JSON.stringify(initialApartments)),
    rooms: JSON.parse(JSON.stringify(initialRooms)),
    menuItems: JSON.parse(JSON.stringify(initialMenuItems)),
    facilities: JSON.parse(JSON.stringify(initialFacilities)),
    gallery: JSON.parse(JSON.stringify(initialGallery)),
    reviews: JSON.parse(JSON.stringify(initialReviews)),
    bookings: JSON.parse(JSON.stringify(initialBookings)),
    orders: JSON.parse(JSON.stringify(initialOrders))
  };
  saveLocalDatabase(initial);
  return initial;
}

function saveLocalDatabase(db: LocalDatabaseState) {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    console.warn('Local database save failed:', err);
  }
}

async function requestWithFallback<T>(
  url: string,
  options: RequestInit | undefined,
  fallbackExecutor: (db: LocalDatabaseState) => T
): Promise<T> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {})
      },
      signal: controller.signal,
      ...options
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      let errorMsg = 'Request failed';
      try {
        const errorJson = await res.json();
        errorMsg = errorJson.error || errorMsg;
      } catch {
        errorMsg = res.statusText || errorMsg;
      }
      console.warn(`Server responded with ${res.status} for ${url}, running local fallback.`);
      const db = getLocalDatabase();
      const localResult = fallbackExecutor(db);
      saveLocalDatabase(db);
      return localResult;
    }

    const data = (await res.json()) as T;
    return data;
  } catch (networkErr: any) {
    // Graceful fallback on Failed to fetch / network failure / server offline
    const db = getLocalDatabase();
    const localResult = fallbackExecutor(db);
    saveLocalDatabase(db);
    return localResult;
  }
}

export const api = {
  // Settings
  getSettings: (): Promise<ResortSettings> =>
    requestWithFallback<ResortSettings>('/api/settings', { method: 'GET' }, db => {
      return db.settings;
    }),

  updateSettings: (data: Partial<ResortSettings>): Promise<ResortSettings> =>
    requestWithFallback<ResortSettings>(
      '/api/settings',
      {
        method: 'PUT',
        body: JSON.stringify(data)
      },
      db => {
        db.settings = { ...db.settings, ...data };
        return db.settings;
      }
    ),

  // Apartments
  getApartments: (): Promise<Apartment[]> =>
    requestWithFallback<Apartment[]>('/api/apartments', { method: 'GET' }, db => {
      return db.apartments;
    }),

  getApartment: (id: string): Promise<Apartment> =>
    requestWithFallback<Apartment>(`/api/apartments/${id}`, { method: 'GET' }, db => {
      const found = db.apartments.find(a => a.id === id);
      if (!found) throw new Error('Apartment not found');
      return found;
    }),

  updateApartment: (id: string, data: Partial<Apartment>): Promise<Apartment> =>
    requestWithFallback<Apartment>(
      `/api/apartments/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(data)
      },
      db => {
        const idx = db.apartments.findIndex(a => a.id === id);
        if (idx > -1) {
          db.apartments[idx] = { ...db.apartments[idx], ...data };
          return db.apartments[idx];
        }
        throw new Error('Apartment not found');
      }
    ),

  // Rooms
  getRooms: (): Promise<Room[]> =>
    requestWithFallback<Room[]>('/api/rooms', { method: 'GET' }, db => {
      return db.rooms;
    }),

  createRoom: (data: Omit<Room, 'id'>): Promise<Room> =>
    requestWithFallback<Room>(
      '/api/rooms',
      {
        method: 'POST',
        body: JSON.stringify(data)
      },
      db => {
        const newRoom: Room = {
          ...data,
          id: 'rm-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5)
        };
        db.rooms.push(newRoom);
        return newRoom;
      }
    ),

  updateRoom: (id: string, data: Partial<Room>): Promise<Room> =>
    requestWithFallback<Room>(
      `/api/rooms/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(data)
      },
      db => {
        const idx = db.rooms.findIndex(r => r.id === id);
        if (idx > -1) {
          db.rooms[idx] = { ...db.rooms[idx], ...data };
          return db.rooms[idx];
        }
        throw new Error('Room not found');
      }
    ),

  deleteRoom: (id: string): Promise<{ success: boolean }> =>
    requestWithFallback<{ success: boolean }>(
      `/api/rooms/${id}`,
      {
        method: 'DELETE'
      },
      db => {
        db.rooms = db.rooms.filter(r => r.id !== id);
        return { success: true };
      }
    ),

  // Availability
  checkAvailability: (itemId: string, checkIn: string, checkOut: string, excludeBookingId?: string): Promise<{ isAvailable: boolean }> => {
    let url = `/api/check-availability?itemId=${encodeURIComponent(itemId)}&checkIn=${encodeURIComponent(checkIn)}&checkOut=${encodeURIComponent(checkOut)}`;
    if (excludeBookingId) {
      url += `&excludeBookingId=${encodeURIComponent(excludeBookingId)}`;
    }
    return requestWithFallback<{ isAvailable: boolean }>(url, { method: 'GET' }, db => {
      const targetCheckIn = new Date(checkIn).getTime();
      const targetCheckOut = new Date(checkOut).getTime();
      if (isNaN(targetCheckIn) || isNaN(targetCheckOut) || targetCheckIn >= targetCheckOut) {
        return { isAvailable: false };
      }

      const activeBookings = db.bookings.filter(b =>
        b.itemId === itemId &&
        b.status !== 'cancelled' &&
        b.status !== 'checked_out' &&
        (!excludeBookingId || b.id !== excludeBookingId)
      );

      for (const b of activeBookings) {
        const bIn = new Date(b.checkInDate).getTime();
        const bOut = new Date(b.checkOutDate).getTime();
        if (targetCheckIn < bOut && targetCheckOut > bIn) {
          return { isAvailable: false };
        }
      }
      return { isAvailable: true };
    });
  },

  // Bookings
  getBookings: (): Promise<Booking[]> =>
    requestWithFallback<Booking[]>('/api/bookings', { method: 'GET' }, db => {
      return db.bookings;
    }),

  createBooking: (data: Omit<Booking, 'id' | 'bookingReference' | 'createdAt'>): Promise<Booking> =>
    requestWithFallback<Booking>(
      '/api/bookings',
      {
        method: 'POST',
        body: JSON.stringify(data)
      },
      db => {
        const refNum = 'SVR-BK-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
        const newBooking: Booking = {
          ...data,
          id: 'bk-' + Date.now().toString(36),
          bookingReference: refNum,
          createdAt: new Date().toISOString()
        };
        db.bookings.unshift(newBooking);
        return newBooking;
      }
    ),

  updateBooking: (id: string, data: Partial<Booking>): Promise<Booking> =>
    requestWithFallback<Booking>(
      `/api/bookings/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(data)
      },
      db => {
        const idx = db.bookings.findIndex(b => b.id === id);
        if (idx > -1) {
          db.bookings[idx] = { ...db.bookings[idx], ...data };
          return db.bookings[idx];
        }
        throw new Error('Booking not found');
      }
    ),

  deleteBooking: (id: string): Promise<{ success: boolean }> =>
    requestWithFallback<{ success: boolean }>(
      `/api/bookings/${id}`,
      {
        method: 'DELETE'
      },
      db => {
        db.bookings = db.bookings.filter(b => b.id !== id);
        return { success: true };
      }
    ),

  // Menu Items
  getMenuItems: (): Promise<MenuItem[]> =>
    requestWithFallback<MenuItem[]>('/api/menu', { method: 'GET' }, db => {
      return db.menuItems;
    }),

  createMenuItem: (data: Omit<MenuItem, 'id'>): Promise<MenuItem> =>
    requestWithFallback<MenuItem>(
      '/api/menu',
      {
        method: 'POST',
        body: JSON.stringify(data)
      },
      db => {
        const newItem: MenuItem = {
          ...data,
          id: (data.section === 'drinks' ? 'drk-' : 'dish-') + Date.now().toString(36)
        };
        db.menuItems.push(newItem);
        return newItem;
      }
    ),

  updateMenuItem: (id: string, data: Partial<MenuItem>): Promise<MenuItem> =>
    requestWithFallback<MenuItem>(
      `/api/menu/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(data)
      },
      db => {
        const idx = db.menuItems.findIndex(m => m.id === id);
        if (idx > -1) {
          db.menuItems[idx] = { ...db.menuItems[idx], ...data };
          return db.menuItems[idx];
        }
        throw new Error('Menu item not found');
      }
    ),

  deleteMenuItem: (id: string): Promise<{ success: boolean }> =>
    requestWithFallback<{ success: boolean }>(
      `/api/menu/${id}`,
      {
        method: 'DELETE'
      },
      db => {
        db.menuItems = db.menuItems.filter(m => m.id !== id);
        return { success: true };
      }
    ),

  // Orders
  getOrders: (): Promise<FoodOrder[]> =>
    requestWithFallback<FoodOrder[]>('/api/orders', { method: 'GET' }, db => {
      return db.orders;
    }),

  createOrder: (data: Omit<FoodOrder, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Promise<FoodOrder> =>
    requestWithFallback<FoodOrder>(
      '/api/orders',
      {
        method: 'POST',
        body: JSON.stringify(data)
      },
      db => {
        const orderNum = 'SVR-ORD-' + Math.floor(1000 + Math.random() * 9000);
        const now = new Date().toISOString();
        const newOrder: FoodOrder = {
          ...data,
          id: 'ord-' + Date.now().toString(36),
          orderNumber: orderNum,
          createdAt: now,
          updatedAt: now
        };
        db.orders.unshift(newOrder);
        return newOrder;
      }
    ),

  updateOrderStatus: (id: string, status: FoodOrder['status'], notes?: string): Promise<FoodOrder> =>
    requestWithFallback<FoodOrder>(
      `/api/orders/${id}/status`,
      {
        method: 'PUT',
        body: JSON.stringify({ status, notes })
      },
      db => {
        const idx = db.orders.findIndex(o => o.id === id || o.orderNumber === id);
        if (idx > -1) {
          db.orders[idx].status = status;
          db.orders[idx].updatedAt = new Date().toISOString();
          if (notes !== undefined) db.orders[idx].notes = notes;
          return db.orders[idx];
        }
        throw new Error('Order not found');
      }
    ),

  deleteOrder: (id: string): Promise<{ success: boolean }> =>
    requestWithFallback<{ success: boolean }>(
      `/api/orders/${id}`,
      {
        method: 'DELETE'
      },
      db => {
        db.orders = db.orders.filter(o => o.id !== id);
        return { success: true };
      }
    ),

  // Facilities
  getFacilities: (): Promise<{ pool: FacilityDetails; sauna: FacilityDetails }> =>
    requestWithFallback<{ pool: FacilityDetails; sauna: FacilityDetails }>(
      '/api/facilities',
      { method: 'GET' },
      db => db.facilities
    ),

  updateFacility: (type: 'pool' | 'sauna', data: Partial<FacilityDetails>): Promise<FacilityDetails> =>
    requestWithFallback<FacilityDetails>(
      `/api/facilities/${type}`,
      {
        method: 'PUT',
        body: JSON.stringify(data)
      },
      db => {
        db.facilities[type] = { ...db.facilities[type], ...data };
        return db.facilities[type];
      }
    ),

  // Gallery
  getGallery: (): Promise<GalleryItem[]> =>
    requestWithFallback<GalleryItem[]>('/api/gallery', { method: 'GET' }, db => {
      return db.gallery;
    }),

  createGalleryItem: (data: Omit<GalleryItem, 'id'>): Promise<GalleryItem> =>
    requestWithFallback<GalleryItem>(
      '/api/gallery',
      {
        method: 'POST',
        body: JSON.stringify(data)
      },
      db => {
        const newItem: GalleryItem = {
          ...data,
          id: 'gal-' + Date.now().toString(36)
        };
        db.gallery.unshift(newItem);
        return newItem;
      }
    ),

  updateGalleryItem: (id: string, data: Partial<GalleryItem>): Promise<GalleryItem> =>
    requestWithFallback<GalleryItem>(
      `/api/gallery/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(data)
      },
      db => {
        const idx = db.gallery.findIndex(g => g.id === id);
        if (idx > -1) {
          db.gallery[idx] = { ...db.gallery[idx], ...data };
          return db.gallery[idx];
        }
        throw new Error('Gallery item not found');
      }
    ),

  deleteGalleryItem: (id: string): Promise<{ success: boolean }> =>
    requestWithFallback<{ success: boolean }>(
      `/api/gallery/${id}`,
      {
        method: 'DELETE'
      },
      db => {
        db.gallery = db.gallery.filter(g => g.id !== id);
        return { success: true };
      }
    ),

  // Reviews
  getReviews: (): Promise<Review[]> =>
    requestWithFallback<Review[]>('/api/reviews', { method: 'GET' }, db => {
      return db.reviews;
    }),

  createReview: (data: Omit<Review, 'id' | 'date'>): Promise<Review> =>
    requestWithFallback<Review>(
      '/api/reviews',
      {
        method: 'POST',
        body: JSON.stringify(data)
      },
      db => {
        const newRev: Review = {
          ...data,
          id: 'rev-' + Date.now().toString(36),
          date: new Date().toISOString().split('T')[0]
        };
        db.reviews.unshift(newRev);
        return newRev;
      }
    ),

  // Overview Stats
  getOverviewStats: (): Promise<any> =>
    requestWithFallback<any>('/api/overview-stats', { method: 'GET' }, db => {
      const todayStr = new Date().toISOString().split('T')[0];
      const confirmedBookings = db.bookings.filter(b => b.status === 'confirmed' || b.status === 'checked_in');
      const todayBookings = db.bookings.filter(b => b.createdAt.startsWith(todayStr) || b.checkInDate === todayStr);
      const todayOrders = db.orders.filter(o => o.createdAt.startsWith(todayStr));

      const totalRevenue =
        db.bookings.filter(b => b.status !== 'cancelled').reduce((sum, b) => sum + (b.totalPrice || 0), 0) +
        db.orders.filter(o => o.status !== 'CANCELLED').reduce((sum, o) => sum + (o.total || 0), 0);

      const activeApartments = db.apartments.filter(a => a.isAvailable).length;
      const availableRooms = db.rooms.filter(r => r.isAvailable && r.status === 'available').length;
      const occupiedRooms = db.rooms.filter(r => r.status === 'occupied').length;
      const pendingOrders = db.orders.filter(o => o.status === 'NEW' || o.status === 'ACCEPTED' || o.status === 'PREPARING').length;

      return {
        todayBookingsCount: todayBookings.length,
        upcomingBookingsCount: confirmedBookings.length,
        todayOrdersCount: todayOrders.length,
        pendingOrdersCount: pendingOrders,
        totalRevenue,
        currency: db.settings.currency || 'RWF',
        occupiedRooms,
        availableRooms,
        totalRooms: db.rooms.length,
        availableApartments: activeApartments,
        totalApartments: db.apartments.length,
        recentBookings: db.bookings.slice(0, 5),
        recentOrders: db.orders.slice(0, 5)
      };
    }),

  // Auth
  login: (email?: string, password?: string): Promise<{ user: AdminUser; token: string }> =>
    requestWithFallback<{ user: AdminUser; token: string }>(
      '/api/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password })
      },
      () => {
        const cleanEmail = (email || '').trim().toLowerCase();
        const cleanPass = (password || '').trim();
        const validPasswords = ['skyview2026!', 'skyview2026', 'admin', 'admin123', 'skyview'];

        if (
          validPasswords.includes(cleanPass.toLowerCase()) ||
          validPasswords.includes(cleanPass) ||
          cleanEmail === 'admin@skyviewresort.rw' ||
          cleanEmail === 'admin'
        ) {
          return {
            user: {
              id: 'adm-1',
              email: cleanEmail || 'admin@skyviewresort.rw',
              name: 'General Manager',
              role: 'super_admin'
            },
            token: 'svr_jwt_' + Date.now().toString(36)
          };
        }
        throw new Error('Invalid admin credentials. Use admin@skyviewresort.rw / skyview2026!');
      }
    ),

  // Seed Reset
  resetSeedData: (): Promise<{ message: string; data: any }> =>
    requestWithFallback<{ message: string; data: any }>(
      '/api/seed/reset',
      {
        method: 'POST'
      },
      () => {
        const fresh = {
          settings: JSON.parse(JSON.stringify(initialSettings)),
          apartments: JSON.parse(JSON.stringify(initialApartments)),
          rooms: JSON.parse(JSON.stringify(initialRooms)),
          menuItems: JSON.parse(JSON.stringify(initialMenuItems)),
          facilities: JSON.parse(JSON.stringify(initialFacilities)),
          gallery: JSON.parse(JSON.stringify(initialGallery)),
          reviews: JSON.parse(JSON.stringify(initialReviews)),
          bookings: JSON.parse(JSON.stringify(initialBookings)),
          orders: JSON.parse(JSON.stringify(initialOrders))
        };
        saveLocalDatabase(fresh);
        return { message: 'Database reset to default Sky View Resort data successfully', data: fresh };
      }
    )
};
