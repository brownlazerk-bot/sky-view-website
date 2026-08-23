import { Apartment, Room, MenuItem, FacilityDetails, GalleryItem, Review, ResortSettings, Booking, FoodOrder } from '../types';

export const initialSettings: ResortSettings = {
  resortName: 'Sky View Resort',
  tagline: 'Relax. Stay. Dine. Enjoy.',
  locationArea: 'Seven to Seven area, Rwanda',
  country: 'Rwanda',
  phone: '+250 788 123 456',
  whatsapp: '+250 788 123 456',
  email: 'info@skyviewresort.rw',
  address: 'Seven to Seven Hillside Road, Rwanda',
  googleMapsUrl: 'https://maps.google.com/?q=Seven+to+Seven+Rwanda',
  currency: 'RWF',
  checkInTime: '14:00',
  checkOutTime: '11:00',
  restaurantHours: '06:30 - 23:00',
  barHours: '10:00 - 01:00',
  poolHours: '07:00 - 20:00',
  saunaHours: '09:00 - 21:00',
  // Payment accounts
  momoPayCode: '182930',
  momoName: 'SKY VIEW RESORT RWANDA',
  momoPhone: '+250 788 123 456',
  airtelMoneyCode: '492019',
  airtelMoneyName: 'SKY VIEW RESORT',
  bankName: 'Bank of Kigali (BK)',
  bankAccountNumber: '00040-00123456-78',
  bankAccountName: 'SKY VIEW RESORT LTD',
  paymentInstructions: 'Please make your payment via MTN MoMo Pay (Code: 182930) or Airtel Money, then attach your payment confirmation screenshot on WhatsApp to receive instant confirmation.',
  socialLinks: {
    facebook: 'https://facebook.com/skyviewresortrwanda',
    instagram: 'https://instagram.com/skyviewresort_rw',
    tripadvisor: 'https://tripadvisor.com/skyviewresort'
  },
  heroTitle: 'Relax. Stay. Dine. Enjoy.',
  heroSubtitle: 'Experience panoramic hill views, supreme comfort, exquisite Rwandan dining, and genuine hospitality at Sky View Resort.',
  heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80',
  heroImages: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80'
  ],
  heroAutoSlideInterval: 5,
  aboutUsTitle: 'Your Hillside Haven in Rwanda',
  aboutUsDescription: 'Perched in the vibrant Seven to Seven area, Sky View Resort blends serene Rwandan landscapes with modern luxury. Whether you seek spacious family apartments, cozy executive guest rooms, fresh lake fish and grilled delicacies at our restaurant, artisanal cocktails at the bar, or pure wellness in our pool and sauna, we promise an unforgettable stay.',
  aboutUsImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80'
};

export const initialApartments: Apartment[] = [
  {
    id: 'apt-1',
    name: 'Karisimbi Presidential Family Apartment',
    unitNumber: 'Apartment 1',
    slug: 'karisimbi-family-apartment',
    description: 'A lavish 3-bedroom hillside penthouse apartment with breathtaking panoramic views of the Seven to Seven hills. Features a full chef’s kitchen, dining salon, private balcony lounge, 2 modern bathrooms, high-speed WiFi, and 24/7 dedicated room service. Perfect for families or travelling delegations.',
    shortDescription: 'Spacious 3-bedroom luxury penthouse apartment with private balcony & panoramic views.',
    capacity: 6,
    bedrooms: 3,
    beds: 4,
    bathrooms: 2,
    sizeSqM: 145,
    pricePerNight: 160000, // 160,000 RWF
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: [
      'Full Fitted Kitchen',
      'Panoramic Balcony',
      'High-Speed Wi-Fi',
      'Smart 55" TV (Netflix)',
      'Dining Table (6 seats)',
      'Washing Machine',
      'Air Conditioning',
      'En-suite Master Bath',
      'Daily Housekeeping',
      'Dedicated Butler / Concierge'
    ],
    isAvailable: true,
    featured: true
  },
  {
    id: 'apt-2',
    name: 'Muhabura Horizon Family Suite Apartment',
    unitNumber: 'Apartment 2',
    slug: 'muhabura-family-suite',
    description: 'An elegantly appointed 2-bedroom family apartment overlooking the resort pool and tropical gardens. Equipped with an open-plan kitchen, cozy living room, premium plush beds, marble bathroom with rain shower, and outdoor sunset terrace.',
    shortDescription: 'Warm 2-bedroom garden & pool view apartment with modern kitchen and terrace.',
    capacity: 5,
    bedrooms: 2,
    beds: 3,
    bathrooms: 2,
    sizeSqM: 110,
    pricePerNight: 125000, // 125,000 RWF
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80'
    ],
    amenities: [
      'Open-Plan Kitchen',
      'Poolside & Garden View',
      'High-Speed Wi-Fi',
      'Smart 50" TV',
      'Rain Shower',
      'Tea & Coffee Station',
      'Air Conditioning',
      'Terrace Sitting Area',
      'Daily Housekeeping'
    ],
    isAvailable: true,
    featured: true
  }
];

export const initialRooms: Room[] = [
  {
    id: 'rm-101',
    name: 'Executive King Mountain View Room',
    roomNumber: '101',
    type: 'Executive',
    description: 'Indulge in unmatched relaxation with a king-size plush mattress, private sunset terrace, work desk, rainfall bathroom, and 4K flat screen TV.',
    pricePerNight: 75000, // 75,000 RWF
    capacity: 2,
    bedType: '1 King Bed',
    sizeSqM: 38,
    amenities: ['King Size Bed', 'Mountain View', 'High-Speed Wi-Fi', 'En-suite Rain Shower', 'Work Desk', 'Mini Fridge', 'Smart TV', 'Free Breakfast'],
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'
    ],
    isAvailable: true,
    status: 'available',
    floor: '1st Floor'
  },
  {
    id: 'rm-102',
    name: 'Deluxe Twin Garden Room',
    roomNumber: '102',
    type: 'Deluxe',
    description: 'Spacious guest room featuring two queen beds, serene views of the resort flora, and peaceful tranquility for friends or business colleagues.',
    pricePerNight: 65000, // 65,000 RWF
    capacity: 3,
    bedType: '2 Queen Beds',
    sizeSqM: 42,
    amenities: ['2 Queen Beds', 'Garden View', 'High-Speed Wi-Fi', 'Private Balcony', 'Tea & Coffee Maker', 'Smart TV', 'Free Breakfast'],
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80'
    ],
    isAvailable: true,
    status: 'available',
    floor: '1st Floor'
  },
  {
    id: 'rm-201',
    name: 'Honeymoon Panorama Suite',
    roomNumber: '201',
    type: 'Suite',
    description: 'A romantic private sanctuary offering a standalone soaking tub with hills view, ambient lighting, complimentary fruit basket, and king-size bed.',
    pricePerNight: 95000, // 95,000 RWF
    capacity: 2,
    bedType: '1 Luxury King Bed',
    sizeSqM: 52,
    amenities: ['Soaking Tub with View', 'King Bed', 'Complimentary Champagne & Fruits', 'Private Terrace', 'Room Service', 'Smart TV', 'Luxury Bathrobes'],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1000&q=80'
    ],
    isAvailable: true,
    status: 'available',
    floor: '2nd Floor'
  },
  {
    id: 'rm-202',
    name: 'Classic Comfort Single Room',
    roomNumber: '202',
    type: 'Standard',
    description: 'Clean, modern, and quiet room designed for solo travelers or short business stopovers in Seven to Seven area.',
    pricePerNight: 45000, // 45,000 RWF
    capacity: 1,
    bedType: '1 Queen Bed',
    sizeSqM: 26,
    amenities: ['Queen Bed', 'Fast Wi-Fi', 'Hot Shower', 'Desk & Chair', 'Cable TV', 'Breakfast Included'],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80'
    ],
    isAvailable: true,
    status: 'available',
    floor: '2nd Floor'
  },
  {
    id: 'rm-203',
    name: 'Sunset Superior Double',
    roomNumber: '203',
    type: 'Deluxe',
    description: 'Wake up to the gentle breeze and golden evening light. Features warm wooden finishes, premium bedding, and a mini-bar.',
    pricePerNight: 70000, // 70,000 RWF
    capacity: 2,
    bedType: '1 King Bed',
    sizeSqM: 35,
    amenities: ['King Bed', 'Sunset Balcony', 'High-Speed Wi-Fi', 'Rain Shower', 'Mini Bar', 'Breakfast Included'],
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=80'
    ],
    isAvailable: true,
    status: 'available',
    floor: '2nd Floor'
  }
];

export const initialMenuItems: MenuItem[] = [
  // FOOD - Rwandan & Specialties
  {
    id: 'dish-1',
    name: 'Signature Rwandan Goat Brochettes',
    description: 'Tender marinated goat skewers char-grilled to perfection with piri-piri glaze, served with fried plantains (mizuzu) or golden potato wedges (ibirayi) and fresh garden kachumbari salad.',
    price: 8500, // 8,500 RWF
    category: 'rwandan_specialties',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 25,
    tags: ['Best Seller', 'Local Favorite', 'Chef Special']
  },
  {
    id: 'dish-2',
    name: 'Fresh Whole Grilled Tilapia',
    description: 'Fresh local Lake Kivu tilapia seasoned with garlic, ginger, rosemary, and lemon butter, grilled whole and served with dodo greens and steamed cassava or chips.',
    price: 14000, // 14,000 RWF
    category: 'rwandan_specialties',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 35,
    tags: ['Fresh Fish', 'Signature']
  },
  {
    id: 'dish-3',
    name: 'Sky View Famous Akabenz',
    description: 'Crispy roasted pork bites simmered in caramelized onions, sweet bell peppers, and chili sauce. A staple celebratory Rwandan specialty.',
    price: 11000, // 11,000 RWF
    category: 'rwandan_specialties',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 30,
    tags: ['Popular', 'Spicy']
  },
  {
    id: 'dish-4',
    name: 'Full Hillside Breakfast Platter',
    description: 'Two farm-fresh eggs cooked to order, beef sausages, crispy bacon, grilled tomato, sautéed mushrooms, toast, butter, seasonal fruit bowl, and Rwandan fresh coffee or spiced tea.',
    price: 9000, // 9,000 RWF
    category: 'breakfast',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 20,
    tags: ['Breakfast']
  },
  {
    id: 'dish-5',
    name: 'Chicken Supreme & Creamy Mushroom',
    description: 'Pan-seared tender chicken breast topped with a rich wild mushroom and thyme cream sauce, paired with herb-roasted potatoes.',
    price: 12500, // 12,500 RWF
    category: 'dinner',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: false,
    preparationTimeMinutes: 25,
    tags: ['Dinner', 'Chef Pick']
  },
  {
    id: 'dish-6',
    name: 'Sky View Classic Burger & Fries',
    description: 'Juicy 100% prime beef patty, cheddar cheese, caramelized onions, crisp lettuce, tomato, house secret sauce in a toasted brioche bun with crispy fries.',
    price: 9500, // 9,500 RWF
    category: 'lunch',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 20,
    tags: ['Lunch', 'Fast Favorite']
  },
  {
    id: 'dish-7',
    name: 'BBQ Mixed Meat Platter (Serves 2-3)',
    description: 'Generous sharing board of beef brochettes, grilled chicken wings, pork ribs, grilled sausages, plantains, fries, and trio of homemade dips.',
    price: 26000, // 26,000 RWF
    category: 'grill_bbq',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 40,
    tags: ['Family Sharing', 'BBQ']
  },
  {
    id: 'dish-8',
    name: 'Crispy Samosa Trio (Beef or Veggie)',
    description: '3 golden, flaky pastry pockets packed with spiced ground beef or fragrant garden vegetables, served with sweet chili dipping sauce.',
    price: 4500, // 4,500 RWF
    category: 'snacks',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: false,
    preparationTimeMinutes: 15,
    tags: ['Snack', 'Appetizer']
  },
  {
    id: 'dish-9',
    name: 'Warm Belgian Chocolate Lava Cake',
    description: 'Decadent warm molten dark chocolate cake served with a scoop of vanilla bean ice cream and fresh mint leaf.',
    price: 6000, // 6,000 RWF
    category: 'desserts',
    section: 'food',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: false,
    preparationTimeMinutes: 15,
    tags: ['Dessert', 'Sweet']
  },

  // DRINKS & BAR
  {
    id: 'drk-1',
    name: 'Virunga Craft Beer (330ml)',
    description: 'Premium craft lager brewed from volcanic mountain spring water and malted barley. Crisp, refreshing finish.',
    price: 3000, // 3,000 RWF
    category: 'beer',
    section: 'drinks',
    image: 'https://images.unsplash.com/photo-1608270195507-6f81395fa33b?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 3,
    tags: ['Local Craft', 'Cold']
  },
  {
    id: 'drk-2',
    name: 'Mutzig Premium Lager (500ml)',
    description: 'Rwanda’s favorite rich and balanced lager served ice-cold with a frosted glass.',
    price: 2500, // 2,500 RWF
    category: 'beer',
    section: 'drinks',
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: false,
    preparationTimeMinutes: 2,
    tags: ['Popular Beer']
  },
  {
    id: 'drk-3',
    name: 'Sky View Hillside Sunset Cocktail',
    description: 'White rum, fresh passion fruit puree, triple sec, lime juice, dash of grenadine, and crushed ice garnished with rosemary.',
    price: 7500, // 7,500 RWF
    category: 'cocktails',
    section: 'drinks',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 5,
    tags: ['Signature Cocktail']
  },
  {
    id: 'drk-4',
    name: 'Classic Mojito',
    description: 'Bacardi white rum, muddled fresh garden mint, brown sugar, lime wedges, and sparkling soda water.',
    price: 7000, // 7,000 RWF
    category: 'cocktails',
    section: 'drinks',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: false,
    preparationTimeMinutes: 5,
    tags: ['Cocktail']
  },
  {
    id: 'drk-5',
    name: 'South African Pinotage (Glass / Bottle)',
    description: 'Deep red wine with aromas of ripe berries, dark chocolate, and smoky oak. Glass: 6,000 RWF / Bottle: 28,000 RWF.',
    price: 6000, // 6,000 RWF (by glass)
    category: 'wine',
    section: 'drinks',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: false,
    preparationTimeMinutes: 3,
    tags: ['Fine Wine']
  },
  {
    id: 'drk-6',
    name: 'Freshly Pressed Passion & Mango Juice',
    description: '100% natural, chilled pure fruit nectar squeezed from locally harvested Rwandan passion fruits and ripe sweet mangoes.',
    price: 3500, // 3,500 RWF
    category: 'juices',
    section: 'drinks',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 5,
    tags: ['Fresh Juice', 'Healthy']
  },
  {
    id: 'drk-7',
    name: 'Rwandan Single-Origin Bourbon Cappuccino',
    description: 'Freshly ground premium high-altitude Rwandan Arabica beans, rich double espresso, steamed velvety milk foam, and cocoa dust.',
    price: 3000, // 3,000 RWF
    category: 'coffee_tea',
    section: 'drinks',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: true,
    preparationTimeMinutes: 5,
    tags: ['Rwandan Coffee', 'Hot']
  },
  {
    id: 'drk-8',
    name: 'Inyange Mineral Water (500ml / 1.5L)',
    description: 'Crisp, natural Rwandan spring water, sparkling or still.',
    price: 1200, // 1,200 RWF
    category: 'water',
    section: 'drinks',
    image: 'https://images.unsplash.com/photo-1559839914-ba2a0e41712a?auto=format&fit=crop&w=600&q=80',
    isAvailable: true,
    isFeatured: false,
    preparationTimeMinutes: 1,
    tags: ['Water']
  }
];

export const initialFacilities: { pool: FacilityDetails; sauna: FacilityDetails } = {
  pool: {
    id: 'pool',
    title: 'Crystal Horizon Swimming Pool',
    subtitle: 'Relax, swim, and soak in panoramic Rwandan hillside views.',
    description: 'Our infinity-style swimming pool offers crystal clean, temperature-managed waters bordered by cushioned sun loungers, private cabanas, and full poolside bar service. Perfect for morning laps, daytime leisure with family, or enjoying sunset cocktails.',
    images: [
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80'
    ],
    openingHours: '07:00 AM - 08:00 PM Daily',
    pricingInfo: 'Free for in-house apartment & room guests. Day Pass for visitors: 5,000 RWF (Adults) / 3,000 RWF (Children).',
    priceAmount: 5000,
    rules: [
      'Appropriate swimwear required at all times.',
      'Children under 12 must be supervised by an adult.',
      'Shower before entering the pool.',
      'No glassware or glass bottles near the pool rim.',
      'Pool towels available at the wellness desk.'
    ],
    includedServices: [
      'Complimentary clean towel service',
      'Sunbed and cabana usage',
      'Poolside drinks & food ordering directly to your lounger',
      'Outdoor freshwater shower & changing rooms'
    ],
    extraServices: [
      { name: 'Private Poolside VIP Cabana (Full Day with Fruit Platter)', price: 25000 },
      { name: 'Swimming Lessons with Certified Instructor (1 Hour)', price: 15000 }
    ]
  },
  sauna: {
    id: 'sauna',
    title: 'Hillside Herbal Steam & Finnish Dry Sauna',
    subtitle: 'Detoxify your body, ease muscle tension, and rejuvenate your mind.',
    description: 'Immerse yourself in our tranquil cedar-wood sauna and eucalyptus steam baths. Infused with natural aromatic botanicals and soothing ambient lighting, our sauna facilities provide ultimate therapeutic relaxation after a long journey or busy day.',
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80'
    ],
    openingHours: '09:00 AM - 09:00 PM Daily',
    pricingInfo: 'In-house guests: 4,000 RWF / session. Non-resident visitors: 8,000 RWF / session.',
    priceAmount: 8000,
    rules: [
      'Please shower thoroughly before entering.',
      'Sit on a towel inside the wooden benches for hygiene.',
      'Recommended single session duration: 15-20 minutes.',
      'Stay hydrated with complimentary infused herbal water.',
      'Guests with heart conditions or pregnancy should consult staff.'
    ],
    includedServices: [
      'Choice of Finnish Dry Cedar Sauna or Eucalyptus Steam Room',
      'Fresh luxury towels and bathrobes',
      'Unlimited chilled lemon & mint infused spring water',
      'Post-sauna cold plunge shower and relaxation lounge'
    ],
    extraServices: [
      { name: 'Full Body Relaxation Aromatherapy Massage (60 min)', price: 25000 },
      { name: 'Deep Tissue Relief Massage (60 min)', price: 30000 },
      { name: 'Private Couples Sauna & Steam Experience (90 min)', price: 35000 }
    ]
  }
};

export const initialGallery: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Hillside Resort Panorama',
    category: 'resort',
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    caption: 'Majestic view of Sky View Resort overlooking Seven to Seven area, Rwanda.'
  },
  {
    id: 'gal-2',
    title: 'Karisimbi Family Penthouse Living Area',
    category: 'apartments',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80',
    caption: 'Modern luxury furnishing in Family Apartment 1.'
  },
  {
    id: 'gal-3',
    title: 'Infinity Swimming Pool',
    category: 'pool',
    imageUrl: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1000&q=80',
    caption: 'Chilled waters and sun loungers for peaceful relaxation.'
  },
  {
    id: 'gal-4',
    title: 'Executive King Suite',
    category: 'rooms',
    imageUrl: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=80',
    caption: 'King size plush comfort in Room 101 with sunset balcony.'
  },
  {
    id: 'gal-5',
    title: 'Sky View Hillside Dining & Bar',
    category: 'restaurant',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    caption: 'Gourmet dining and romantic ambient terrace.'
  },
  {
    id: 'gal-6',
    title: 'Signature Grilled Brochettes',
    category: 'restaurant',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    caption: 'Char-grilled goat brochettes with plantains and fresh salads.'
  },
  {
    id: 'gal-7',
    title: 'Herbal Finnish Sauna',
    category: 'sauna',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
    caption: 'Pure wellness and detoxification in our wooden sauna.'
  },
  {
    id: 'gal-8',
    title: 'Craft Cocktails & Rwandan Beers',
    category: 'bar',
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=80',
    caption: 'Handcrafted signature cocktails at our hillside bar.'
  }
];

export const initialReviews: Review[] = [
  {
    id: 'rev-1',
    guestName: 'Jean-Paul Mugisha',
    guestCountry: 'Kigali, Rwanda',
    rating: 5,
    date: '2026-08-14',
    comment: 'Sky View Resort is hands down the best getaway in the Seven to Seven area. The Karisimbi family apartment was exceptionally clean, spacious, and the goat brochettes at the restaurant were delicious!',
    roomOrService: 'Family Apartment 1',
    verified: true
  },
  {
    id: 'rev-2',
    guestName: 'Sarah & David Williams',
    guestCountry: 'United Kingdom',
    rating: 5,
    date: '2026-08-10',
    comment: 'Spectacular views from the room terrace and the staff made us feel like family. The pool was refreshing and having authentic Rwandan coffee every morning was a highlight.',
    roomOrService: 'Executive King Room',
    verified: true
  },
  {
    id: 'rev-3',
    guestName: 'Claire Uwase',
    guestCountry: 'Rwanda',
    rating: 5,
    date: '2026-08-02',
    comment: 'We booked the sauna and had lunch by the pool. Very peaceful, fast food service directly ordered from the phone, and lovely customer care on WhatsApp.',
    roomOrService: 'Sauna & Restaurant',
    verified: true
  }
];

export const initialBookings: Booking[] = [
  {
    id: 'bk-1001',
    bookingReference: 'SVR-BK-2026-8912',
    customerName: 'Patrick Habimana',
    customerPhone: '+250 788 554 433',
    customerEmail: 'habimana.p@example.com',
    numGuests: 4,
    checkInDate: '2026-08-25',
    checkOutDate: '2026-08-28',
    nights: 3,
    itemType: 'apartment',
    itemId: 'apt-1',
    itemName: 'Karisimbi Presidential Family Apartment',
    totalPrice: 480000,
    currency: 'RWF',
    specialRequests: 'Late check-in around 18:00 and extra baby cot please.',
    status: 'confirmed',
    createdAt: '2026-08-20T10:30:00Z',
    notes: 'Airport transfer requested.'
  },
  {
    id: 'bk-1002',
    bookingReference: 'SVR-BK-2026-4419',
    customerName: 'Aline Mukamana',
    customerPhone: '+250 783 112 299',
    customerEmail: 'aline.muka@example.com',
    numGuests: 2,
    checkInDate: '2026-08-24',
    checkOutDate: '2026-08-26',
    nights: 2,
    itemType: 'room',
    itemId: 'rm-101',
    itemName: 'Executive King Mountain View Room',
    totalPrice: 150000,
    currency: 'RWF',
    specialRequests: 'Celebrating wedding anniversary.',
    status: 'confirmed',
    createdAt: '2026-08-22T14:15:00Z'
  }
];

export const initialOrders: FoodOrder[] = [
  {
    id: 'ord-301',
    orderNumber: 'SVR-ORD-4821',
    customerName: 'Eric Manzi',
    customerPhone: '+250 788 998 877',
    deliveryType: 'table',
    locationNumber: 'Table 6 (Pool Terrace)',
    items: [
      { menuItemId: 'dish-1', name: 'Signature Rwandan Goat Brochettes', price: 8500, quantity: 2, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80' },
      { menuItemId: 'drk-1', name: 'Virunga Craft Beer (330ml)', price: 3000, quantity: 2, image: 'https://images.unsplash.com/photo-1608270195507-6f81395fa33b?auto=format&fit=crop&w=600&q=80' }
    ],
    subtotal: 23000,
    serviceCharge: 0,
    total: 23000,
    currency: 'RWF',
    notes: 'Medium spicy please.',
    status: 'PREPARING',
    createdAt: '2026-08-23T11:45:00Z',
    updatedAt: '2026-08-23T11:50:00Z'
  },
  {
    id: 'ord-302',
    orderNumber: 'SVR-ORD-4822',
    customerName: 'Patrick Habimana',
    customerPhone: '+250 788 554 433',
    deliveryType: 'room',
    locationNumber: 'Apartment 1',
    items: [
      { menuItemId: 'dish-2', name: 'Fresh Whole Grilled Tilapia', price: 14000, quantity: 1, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80' },
      { menuItemId: 'drk-6', name: 'Freshly Pressed Passion & Mango Juice', price: 3500, quantity: 2, image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80' }
    ],
    subtotal: 21000,
    serviceCharge: 0,
    total: 21000,
    currency: 'RWF',
    notes: 'Extra lime wedges.',
    status: 'ACCEPTED',
    createdAt: '2026-08-23T12:10:00Z',
    updatedAt: '2026-08-23T12:12:00Z'
  }
];
