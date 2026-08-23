import fs from 'fs';
import path from 'path';
import {
  Apartment,
  Room,
  MenuItem,
  FacilityDetails,
  GalleryItem,
  Review,
  ResortSettings,
  Booking,
  FoodOrder,
  AdminUser
} from '../src/types';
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
} from '../src/data/seedData';

export interface DatabaseSchema {
  settings: ResortSettings;
  apartments: Apartment[];
  rooms: Room[];
  menuItems: MenuItem[];
  facilities: {
    pool: FacilityDetails;
    sauna: FacilityDetails;
  };
  gallery: GalleryItem[];
  reviews: Review[];
  bookings: Booking[];
  orders: FoodOrder[];
  admins: AdminUser[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const defaultAdmins: AdminUser[] = [
  {
    id: 'adm-1',
    email: 'admin@skyviewresort.rw',
    name: 'General Manager',
    role: 'super_admin'
  }
];

class JsonDatabase {
  private data: DatabaseSchema;
  private isLoaded = false;

  constructor() {
    this.data = this.getDefaultData();
    this.init();
  }

  private getDefaultData(): DatabaseSchema {
    return {
      settings: JSON.parse(JSON.stringify(initialSettings)),
      apartments: JSON.parse(JSON.stringify(initialApartments)),
      rooms: JSON.parse(JSON.stringify(initialRooms)),
      menuItems: JSON.parse(JSON.stringify(initialMenuItems)),
      facilities: JSON.parse(JSON.stringify(initialFacilities)),
      gallery: JSON.parse(JSON.stringify(initialGallery)),
      reviews: JSON.parse(JSON.stringify(initialReviews)),
      bookings: JSON.parse(JSON.stringify(initialBookings)),
      orders: JSON.parse(JSON.stringify(initialOrders)),
      admins: defaultAdmins
    };
  }

  private init() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }

      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        if (fileContent.trim()) {
          const parsed = JSON.parse(fileContent);
          // Merge defaults in case schema updated
          const mergedSettings = { ...initialSettings, ...(parsed.settings || {}) };
          if (!mergedSettings.heroImages || mergedSettings.heroImages.length === 0) {
            mergedSettings.heroImages = initialSettings.heroImages || [mergedSettings.heroImage];
          }
          this.data = {
            ...this.getDefaultData(),
            ...parsed,
            settings: mergedSettings,
            facilities: { ...initialFacilities, ...(parsed.facilities || {}) }
          };
          this.isLoaded = true;
          return;
        }
      }

      // If file doesn't exist or is empty, write initial data
      this.data = this.getDefaultData();
      this.save();
      this.isLoaded = true;
    } catch (err) {
      console.error('Error initializing database file, falling back to memory state:', err);
      this.data = this.getDefaultData();
      this.isLoaded = true;
    }
  }

  private save() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Error writing to database file:', err);
    }
  }

  public resetToDefaults() {
    this.data = this.getDefaultData();
    this.save();
    return this.data;
  }

  // --- Settings ---
  public getSettings(): ResortSettings {
    return this.data.settings;
  }

  public updateSettings(partial: Partial<ResortSettings>): ResortSettings {
    this.data.settings = { ...this.data.settings, ...partial };
    this.save();
    return this.data.settings;
  }

  // --- Apartments ---
  public getApartments(): Apartment[] {
    return this.data.apartments;
  }

  public getApartmentById(id: string): Apartment | undefined {
    return this.data.apartments.find(a => a.id === id);
  }

  public updateApartment(id: string, update: Partial<Apartment>): Apartment | null {
    const idx = this.data.apartments.findIndex(a => a.id === id);
    if (idx === -1) return null;
    this.data.apartments[idx] = { ...this.data.apartments[idx], ...update };
    this.save();
    return this.data.apartments[idx];
  }

  // --- Rooms ---
  public getRooms(): Room[] {
    return this.data.rooms;
  }

  public getRoomById(id: string): Room | undefined {
    return this.data.rooms.find(r => r.id === id);
  }

  public createRoom(room: Omit<Room, 'id'>): Room {
    const newRoom: Room = {
      ...room,
      id: 'rm-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 5)
    };
    this.data.rooms.push(newRoom);
    this.save();
    return newRoom;
  }

  public updateRoom(id: string, update: Partial<Room>): Room | null {
    const idx = this.data.rooms.findIndex(r => r.id === id);
    if (idx === -1) return null;
    this.data.rooms[idx] = { ...this.data.rooms[idx], ...update };
    this.save();
    return this.data.rooms[idx];
  }

  public deleteRoom(id: string): boolean {
    const prevLen = this.data.rooms.length;
    this.data.rooms = this.data.rooms.filter(r => r.id !== id);
    if (this.data.rooms.length !== prevLen) {
      this.save();
      return true;
    }
    return false;
  }

  // --- Bookings & Availability ---
  public getBookings(): Booking[] {
    return this.data.bookings;
  }

  public getBookingById(id: string): Booking | undefined {
    return this.data.bookings.find(b => b.id === id || b.bookingReference === id);
  }

  public checkAvailability(itemId: string, checkIn: string, checkOut: string, excludeBookingId?: string): boolean {
    const targetCheckIn = new Date(checkIn).getTime();
    const targetCheckOut = new Date(checkOut).getTime();

    if (isNaN(targetCheckIn) || isNaN(targetCheckOut) || targetCheckIn >= targetCheckOut) {
      return false;
    }

    // Check confirmed or pending bookings
    const activeBookings = this.data.bookings.filter(b => 
      b.itemId === itemId &&
      b.status !== 'cancelled' &&
      b.status !== 'checked_out' &&
      (!excludeBookingId || b.id !== excludeBookingId)
    );

    for (const b of activeBookings) {
      const bIn = new Date(b.checkInDate).getTime();
      const bOut = new Date(b.checkOutDate).getTime();

      // Check date intersection: (targetCheckIn < bOut) && (targetCheckOut > bIn)
      if (targetCheckIn < bOut && targetCheckOut > bIn) {
        return false; // Conflicting booking exists!
      }
    }

    return true;
  }

  public createBooking(bookingData: Omit<Booking, 'id' | 'bookingReference' | 'createdAt'>): { booking?: Booking; error?: string } {
    // Check availability to prevent double bookings
    const isAvail = this.checkAvailability(bookingData.itemId, bookingData.checkInDate, bookingData.checkOutDate);
    if (!isAvail) {
      return { error: 'The selected room or apartment is already booked for these dates. Please choose different dates or another accommodation.' };
    }

    const refNum = 'SVR-BK-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
    const newBooking: Booking = {
      ...bookingData,
      id: 'bk-' + Date.now().toString(36),
      bookingReference: refNum,
      createdAt: new Date().toISOString()
    };

    this.data.bookings.unshift(newBooking);
    this.save();
    return { booking: newBooking };
  }

  public updateBooking(id: string, update: Partial<Booking>): Booking | null {
    const idx = this.data.bookings.findIndex(b => b.id === id);
    if (idx === -1) return null;
    this.data.bookings[idx] = { ...this.data.bookings[idx], ...update };
    this.save();
    return this.data.bookings[idx];
  }

  public deleteBooking(id: string): boolean {
    const prevLen = this.data.bookings.length;
    this.data.bookings = this.data.bookings.filter(b => b.id !== id);
    if (this.data.bookings.length !== prevLen) {
      this.save();
      return true;
    }
    return false;
  }

  // --- Menu Items ---
  public getMenuItems(): MenuItem[] {
    return this.data.menuItems;
  }

  public createMenuItem(item: Omit<MenuItem, 'id'>): MenuItem {
    const newItem: MenuItem = {
      ...item,
      id: (item.section === 'drinks' ? 'drk-' : 'dish-') + Date.now().toString(36)
    };
    this.data.menuItems.push(newItem);
    this.save();
    return newItem;
  }

  public updateMenuItem(id: string, update: Partial<MenuItem>): MenuItem | null {
    const idx = this.data.menuItems.findIndex(m => m.id === id);
    if (idx === -1) return null;
    this.data.menuItems[idx] = { ...this.data.menuItems[idx], ...update };
    this.save();
    return this.data.menuItems[idx];
  }

  public deleteMenuItem(id: string): boolean {
    const prevLen = this.data.menuItems.length;
    this.data.menuItems = this.data.menuItems.filter(m => m.id !== id);
    if (this.data.menuItems.length !== prevLen) {
      this.save();
      return true;
    }
    return false;
  }

  // --- Food & Drinks Orders ---
  public getOrders(): FoodOrder[] {
    return this.data.orders;
  }

  public getOrderById(id: string): FoodOrder | undefined {
    return this.data.orders.find(o => o.id === id || o.orderNumber === id);
  }

  public createOrder(orderData: Omit<FoodOrder, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): FoodOrder {
    const orderNum = 'SVR-ORD-' + Math.floor(1000 + Math.random() * 9000);
    const now = new Date().toISOString();
    const newOrder: FoodOrder = {
      ...orderData,
      id: 'ord-' + Date.now().toString(36),
      orderNumber: orderNum,
      createdAt: now,
      updatedAt: now
    };
    this.data.orders.unshift(newOrder);
    this.save();
    return newOrder;
  }

  public updateOrderStatus(id: string, status: FoodOrder['status'], notes?: string): FoodOrder | null {
    const idx = this.data.orders.findIndex(o => o.id === id || o.orderNumber === id);
    if (idx === -1) return null;
    this.data.orders[idx].status = status;
    this.data.orders[idx].updatedAt = new Date().toISOString();
    if (notes !== undefined) {
      this.data.orders[idx].notes = notes;
    }
    this.save();
    return this.data.orders[idx];
  }

  public deleteOrder(id: string): boolean {
    const prevLen = this.data.orders.length;
    this.data.orders = this.data.orders.filter(o => o.id !== id);
    if (this.data.orders.length !== prevLen) {
      this.save();
      return true;
    }
    return false;
  }

  // --- Facilities ---
  public getFacilities() {
    return this.data.facilities;
  }

  public updateFacility(type: 'pool' | 'sauna', update: Partial<FacilityDetails>): FacilityDetails {
    this.data.facilities[type] = { ...this.data.facilities[type], ...update };
    this.save();
    return this.data.facilities[type];
  }

  // --- Gallery ---
  public getGallery(): GalleryItem[] {
    return this.data.gallery;
  }

  public createGalleryItem(item: Omit<GalleryItem, 'id'>): GalleryItem {
    const newItem: GalleryItem = {
      ...item,
      id: 'gal-' + Date.now().toString(36)
    };
    this.data.gallery.unshift(newItem);
    this.save();
    return newItem;
  }

  public updateGalleryItem(id: string, update: Partial<GalleryItem>): GalleryItem | null {
    const idx = this.data.gallery.findIndex(g => g.id === id);
    if (idx === -1) return null;
    this.data.gallery[idx] = { ...this.data.gallery[idx], ...update };
    this.save();
    return this.data.gallery[idx];
  }

  public deleteGalleryItem(id: string): boolean {
    const prevLen = this.data.gallery.length;
    this.data.gallery = this.data.gallery.filter(g => g.id !== id);
    if (this.data.gallery.length !== prevLen) {
      this.save();
      return true;
    }
    return false;
  }

  // --- Reviews ---
  public getReviews(): Review[] {
    return this.data.reviews;
  }

  public createReview(review: Omit<Review, 'id' | 'date'>): Review {
    const newRev: Review = {
      ...review,
      id: 'rev-' + Date.now().toString(36),
      date: new Date().toISOString().split('T')[0]
    };
    this.data.reviews.unshift(newRev);
    this.save();
    return newRev;
  }

  // --- Dashboard Stats ---
  public getOverviewStats() {
    const todayStr = new Date().toISOString().split('T')[0];
    const totalBookings = this.data.bookings.length;
    const confirmedBookings = this.data.bookings.filter(b => b.status === 'confirmed' || b.status === 'checked_in');
    
    const todayBookings = this.data.bookings.filter(b => b.createdAt.startsWith(todayStr) || b.checkInDate === todayStr);
    const todayOrders = this.data.orders.filter(o => o.createdAt.startsWith(todayStr));

    const totalRevenue = this.data.bookings
      .filter(b => b.status !== 'cancelled')
      .reduce((sum, b) => sum + (b.totalPrice || 0), 0) +
      this.data.orders
      .filter(o => o.status !== 'CANCELLED')
      .reduce((sum, o) => sum + (o.total || 0), 0);

    const activeApartments = this.data.apartments.filter(a => a.isAvailable).length;
    const totalApartments = this.data.apartments.length;

    const availableRooms = this.data.rooms.filter(r => r.isAvailable && r.status === 'available').length;
    const occupiedRooms = this.data.rooms.filter(r => r.status === 'occupied').length;
    const totalRooms = this.data.rooms.length;

    const pendingOrders = this.data.orders.filter(o => o.status === 'NEW' || o.status === 'ACCEPTED' || o.status === 'PREPARING').length;

    return {
      todayBookingsCount: todayBookings.length,
      upcomingBookingsCount: confirmedBookings.length,
      todayOrdersCount: todayOrders.length,
      pendingOrdersCount: pendingOrders,
      totalRevenue,
      currency: this.data.settings.currency || 'RWF',
      occupiedRooms,
      availableRooms,
      totalRooms,
      availableApartments: activeApartments,
      totalApartments,
      recentBookings: this.data.bookings.slice(0, 5),
      recentOrders: this.data.orders.slice(0, 5)
    };
  }
}

export const db = new JsonDatabase();
