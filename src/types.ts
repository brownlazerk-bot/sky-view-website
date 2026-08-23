export type AccommodationType = 'apartment' | 'room';

export interface Amenity {
  id: string;
  name: string;
  icon?: string;
}

export interface Apartment {
  id: string;
  name: string;
  unitNumber: string;
  slug: string;
  description: string;
  shortDescription: string;
  capacity: number; // max guests
  bedrooms: number;
  beds: number;
  bathrooms: number;
  sizeSqM: number;
  pricePerNight: number; // in RWF
  images: string[];
  amenities: string[];
  isAvailable: boolean;
  featured: boolean;
}

export interface Room {
  id: string;
  name: string;
  roomNumber: string;
  type: 'Deluxe' | 'Executive' | 'Standard' | 'Suite' | 'Garden View';
  description: string;
  pricePerNight: number; // in RWF
  capacity: number; // max guests
  bedType: string; // e.g., '1 King Bed' or '2 Queen Beds'
  sizeSqM: number;
  amenities: string[];
  images: string[];
  isAvailable: boolean;
  status: 'available' | 'maintenance' | 'occupied';
  floor?: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled';

export interface Booking {
  id: string;
  bookingReference: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  numGuests: number;
  checkInDate: string; // YYYY-MM-DD
  checkOutDate: string; // YYYY-MM-DD
  nights: number;
  itemType: AccommodationType;
  itemId: string;
  itemName: string;
  totalPrice: number;
  currency: string;
  specialRequests?: string;
  status: BookingStatus;
  paymentStatus?: 'pending_payment' | 'paid_proof_attached' | 'confirmed' | 'refunded';
  paymentMethod?: string;
  paymentReference?: string;
  paymentProofImage?: string;
  createdAt: string;
  notes?: string;
}

export type MenuCategory = 
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'rwandan_specialties'
  | 'grill_bbq'
  | 'snacks'
  | 'desserts'
  | 'beer'
  | 'wine'
  | 'cocktails'
  | 'spirits'
  | 'juices'
  | 'coffee_tea'
  | 'soft_drinks'
  | 'water';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in RWF
  category: MenuCategory;
  section: 'food' | 'drinks';
  image: string;
  isAvailable: boolean;
  isFeatured: boolean;
  preparationTimeMinutes?: number;
  tags?: string[];
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
  image?: string;
  category?: MenuCategory;
}

export type OrderStatus = 
  | 'NEW'
  | 'ACCEPTED'
  | 'PREPARING'
  | 'READY'
  | 'SERVED'
  | 'COMPLETED'
  | 'CANCELLED';

export interface FoodOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryType: 'table' | 'room' | 'takeaway';
  locationNumber: string; // e.g. "Table 4" or "Room 202" or "Apartment 1"
  items: OrderItem[];
  subtotal: number;
  serviceCharge: number;
  total: number;
  currency: string;
  notes?: string;
  status: OrderStatus;
  paymentStatus?: 'pending_payment' | 'paid_proof_attached' | 'confirmed' | 'refunded';
  paymentMethod?: string;
  paymentReference?: string;
  paymentProofImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FacilityDetails {
  id: 'pool' | 'sauna';
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  openingHours: string;
  pricingInfo: string;
  priceAmount?: number;
  rules: string[];
  includedServices: string[];
  extraServices?: { name: string; price: number }[];
}

export interface GalleryItem {
  id: string;
  title?: string;
  category: 'apartments' | 'rooms' | 'restaurant' | 'bar' | 'pool' | 'sauna' | 'resort';
  imageUrl: string;
  url?: string;
  caption: string;
}

export interface Review {
  id: string;
  guestName: string;
  guestCountry?: string;
  rating: number; // 1-5
  date: string;
  comment: string;
  roomOrService?: string;
  verified: boolean;
}

export interface ResortSettings {
  resortName: string;
  tagline: string;
  locationArea: string;
  country: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  googleMapsUrl: string;
  currency: string;
  checkInTime: string;
  checkOutTime: string;
  restaurantHours: string;
  barHours: string;
  poolHours: string;
  saunaHours: string;
  // Payment Gateway & Direct Mobile Money Accounts
  momoPayCode?: string;
  momoName?: string;
  momoPhone?: string;
  airtelMoneyCode?: string;
  airtelMoneyName?: string;
  bankName?: string;
  bankAccountNumber?: string;
  bankAccountName?: string;
  paymentInstructions?: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    tripadvisor?: string;
  };
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImages?: string[];
  heroAutoSlideInterval?: number;
  aboutUsTitle: string;
  aboutUsDescription: string;
  aboutUsImage: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'manager' | 'receptionist' | 'chef';
}
