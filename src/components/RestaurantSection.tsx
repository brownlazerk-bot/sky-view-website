import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { MenuItem, MenuCategory } from '../types';
import { formatRWF, getWhatsAppLink } from '../utils/formatters';
import {
  UtensilsCrossed,
  Wine,
  Coffee,
  Plus,
  Check,
  Search,
  Flame,
  Sparkles,
  ShoppingBag,
  MessageCircle,
  Clock,
  Heart
} from 'lucide-react';

export const RestaurantSection: React.FC = () => {
  const { menuItems, addToCart, setIsCartOpen, settings } = useResort();
  const whatsapp = settings?.whatsapp || '+250 788 123 456';

  const [activeSection, setActiveSection] = useState<'all' | 'food' | 'drinks'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [addedItemIds, setAddedItemIds] = useState<{ [id: string]: boolean }>({});

  const categories: { id: string; label: string; section: 'food' | 'drinks' | 'all' }[] = [
    { id: 'all', label: 'Full Menu', section: 'all' },
    { id: 'rwandan_specialties', label: '🇷🇼 Rwandan Specialties', section: 'food' },
    { id: 'breakfast', label: 'Breakfast', section: 'food' },
    { id: 'lunch', label: 'Lunch & Mains', section: 'food' },
    { id: 'dinner', label: 'Dinner Gourmet', section: 'food' },
    { id: 'grill_bbq', label: 'Grill & BBQ Platters', section: 'food' },
    { id: 'snacks', label: 'Snacks & Bites', section: 'food' },
    { id: 'desserts', label: 'Desserts', section: 'food' },
    { id: 'beer', label: 'Local & Craft Beers', section: 'drinks' },
    { id: 'cocktails', label: 'Signature Cocktails', section: 'drinks' },
    { id: 'wine', label: 'Fine Wines', section: 'drinks' },
    { id: 'juices', label: 'Fresh Pressed Juices', section: 'drinks' },
    { id: 'coffee_tea', label: 'Rwandan Coffee & Tea', section: 'drinks' },
    { id: 'water', label: 'Mineral Water & Soft Drinks', section: 'drinks' }
  ];

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item, 1);
    setAddedItemIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds(prev => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  const filteredItems = menuItems.filter(item => {
    // Section filter
    if (activeSection !== 'all' && item.section !== activeSection) return false;
    // Category filter
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.tags && item.tags.some(t => t.toLowerCase().includes(q)))
      );
    }
    return true;
  });

  return (
    <section id="restaurant" className="py-20 bg-stone-100/70 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold uppercase tracking-wider">
            <UtensilsCrossed className="w-3.5 h-3.5 text-amber-700" />
            <span>Hillside Gastronomy & Bar</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
            Sky View Restaurant & Bar
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Savor authentic Rwandan char-grilled brochettes, fresh Lake Kivu tilapia, Akabenz pork, international classics, volcanic craft beers, and handcrafted cocktails.
          </p>

          {/* Major Section Switcher (Food vs Drinks vs All) */}
          <div className="inline-flex p-1.5 rounded-2xl bg-stone-200/80 max-w-md mx-auto">
            <button
              id="menu-section-all"
              onClick={() => {
                setActiveSection('all');
                setSelectedCategory('all');
              }}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeSection === 'all'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              All Items ({menuItems.length})
            </button>
            <button
              id="menu-section-food"
              onClick={() => {
                setActiveSection('food');
                setSelectedCategory('all');
              }}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeSection === 'food'
                  ? 'bg-white text-amber-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Food Menu
            </button>
            <button
              id="menu-section-drinks"
              onClick={() => {
                setActiveSection('drinks');
                setSelectedCategory('all');
              }}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeSection === 'drinks'
                  ? 'bg-white text-amber-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Bar & Beverages
            </button>
          </div>
        </div>

        {/* Search & Category Tabs */}
        <div className="space-y-4 mb-10">
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="menu-search-input"
              type="text"
              placeholder="Search food, brochettes, cocktails, beers, coffee..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:ring-2 focus:ring-amber-700 outline-hidden shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories
              .filter(c => activeSection === 'all' || c.section === 'all' || c.section === activeSection)
              .map(cat => (
                <button
                  key={cat.id}
                  id={`cat-filter-${cat.id}`}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-amber-700 text-white shadow-sm'
                      : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8 space-y-3">
            <UtensilsCrossed className="w-12 h-12 text-stone-300 mx-auto" />
            <h4 className="text-lg font-bold text-stone-800">No dishes or drinks found</h4>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              We couldn't find items matching your search. Try adjusting the category or search terms.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => {
              const isAdded = addedItemIds[item.id];
              return (
                <div
                  key={item.id}
                  id={`menu-item-${item.id}`}
                  className={`bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group ${
                    !item.isAvailable ? 'opacity-60 grayscale-20' : ''
                  }`}
                >
                  <div>
                    {/* Item Image */}
                    <div className="relative h-48 w-full overflow-hidden bg-stone-900">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent"></div>

                      {/* Featured Tag */}
                      {item.isFeatured && (
                        <div className="absolute top-2.5 left-2.5">
                          <span className="px-2.5 py-1 rounded-md bg-amber-600 text-white text-[11px] font-bold shadow-xs flex items-center gap-1">
                            <Flame className="w-3 h-3" />
                            Popular
                          </span>
                        </div>
                      )}

                      {/* Stock availability */}
                      {!item.isAvailable && (
                        <div className="absolute inset-0 bg-stone-950/70 flex items-center justify-center">
                          <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-md">
                            Currently Sold Out
                          </span>
                        </div>
                      )}

                      {/* Price in Ribbon */}
                      <div className="absolute bottom-2.5 left-3 right-3 flex justify-between items-end text-white">
                        <span className="text-lg font-bold font-serif-luxury text-amber-300">
                          {formatRWF(item.price)}
                        </span>
                        {item.preparationTimeMinutes && (
                          <span className="text-[11px] text-stone-200 bg-stone-900/60 px-2 py-0.5 rounded backdrop-blur-xs flex items-center gap-1">
                            <Clock className="w-3 h-3 text-amber-400" />
                            ~{item.preparationTimeMinutes} min
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-2">
                      <h3 className="font-serif-luxury text-lg font-bold text-stone-900 leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-stone-600 text-xs leading-relaxed line-clamp-3">
                        {item.description}
                      </p>

                      {/* Tags */}
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {item.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded-md bg-stone-100 text-[10px] text-stone-600 font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Add to order action */}
                  <div className="p-5 pt-0 flex gap-2">
                    <button
                      id={`add-to-order-btn-${item.id}`}
                      disabled={!item.isAvailable}
                      onClick={() => handleAddToCart(item)}
                      className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-amber-700 hover:bg-amber-800 disabled:bg-stone-300 text-white shadow-xs'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Add to Order</span>
                        </>
                      )}
                    </button>

                    <a
                      id={`whatsapp-order-item-btn-${item.id}`}
                      href={getWhatsAppLink(
                        whatsapp,
                        `Hello Sky View Resort Restaurant, I would like to order: ${item.name} (${formatRWF(item.price)}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors flex items-center justify-center"
                      title="Order via WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Floating Quick Order Cart Banner */}
        <div className="mt-12 bg-stone-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-stone-800">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider">
              <ShoppingBag className="w-4 h-4" />
              <span>Direct Kitchen & Bar Ordering</span>
            </div>
            <h3 className="font-serif-luxury text-2xl font-bold">
              Ready to enjoy delicious Rwandan food & drinks?
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm max-w-xl">
              Order directly to your table, pool cabana, or room. Staff will prepare your meal immediately with live progress tracking.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="view-cart-banner-btn"
              onClick={() => setIsCartOpen(true)}
              className="px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Open Cart & Checkout</span>
            </button>

            <a
              id="restaurant-whatsapp-cta"
              href={getWhatsAppLink(whatsapp, 'Hello Sky View Resort, I would like to view the menu and place a food order.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
