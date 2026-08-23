import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { getWhatsAppLink, getPhoneLink } from '../utils/formatters';
import {
  Phone,
  MessageCircle,
  ShoppingBag,
  Menu as MenuIcon,
  X,
  Calendar,
  Compass,
  BedDouble,
  UtensilsCrossed,
  Waves,
  Sparkles,
  Images,
  Info,
  MapPin
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    settings,
    cartTotalCount,
    setIsCartOpen,
    setBookingModalItem,
    apartments,
    activeTab,
    setActiveTab,
    showAdminView,
    setShowAdminView
  } = useResort();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const phone = settings?.phone || '+250 788 123 456';
  const whatsapp = settings?.whatsapp || '+250 788 123 456';

  const navLinks = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'apartments', label: 'Apartments', icon: BedDouble },
    { id: 'rooms', label: 'Rooms', icon: BedDouble },
    { id: 'restaurant', label: 'Restaurant & Bar', icon: UtensilsCrossed },
    { id: 'pool', label: 'Pool', icon: Waves },
    { id: 'sauna', label: 'Sauna', icon: Sparkles },
    { id: 'gallery', label: 'Gallery', icon: Images },
    { id: 'about', label: 'About & Location', icon: Info },
    { id: 'contact', label: 'Contact', icon: MapPin }
  ];

  const handleNavClick = (tabId: string) => {
    setShowAdminView(false);
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    const element = document.getElementById(tabId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = () => {
    setShowAdminView(false);
    if (apartments && apartments.length > 0) {
      setBookingModalItem(apartments[0]);
    } else {
      setBookingModalItem(null);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-900/65 backdrop-blur-xl border-b border-white/10 shadow-lg text-white transition-all duration-300">
      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand Name */}
          <div className="flex items-center gap-3">
            <button
              id="navbar-brand-logo-btn"
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-600 via-amber-700 to-amber-900 border border-amber-500/30 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform backdrop-blur-sm">
                <Compass className="w-6 h-6 text-amber-200" />
              </div>
              <div>
                <span className="font-serif-luxury text-2xl font-bold tracking-tight text-white group-hover:text-amber-300 transition-colors block leading-none drop-shadow-xs">
                  {settings?.resortName || 'Sky View Resort'}
                </span>
                <span className="text-[11px] tracking-widest uppercase font-semibold text-amber-400/90 block mt-1">
                  Seven to Seven • Rwanda
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1 lg:space-x-2 text-sm font-medium text-stone-200">
            {navLinks.map(link => {
              const isActive = !showAdminView && activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-3 py-2 rounded-xl transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-amber-300 bg-white/15 border border-white/10 font-semibold shadow-xs backdrop-blur-sm'
                      : 'hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Cart Trigger */}
            <button
              id="navbar-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 text-white transition-all cursor-pointer flex items-center gap-1.5 backdrop-blur-sm group"
              aria-label="View Food and Drinks Cart"
            >
              <ShoppingBag className="w-5 h-5 text-amber-300 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline text-xs font-semibold text-stone-200">Order</span>
              {cartTotalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-600 text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs animate-bounce">
                  {cartTotalCount}
                </span>
              )}
            </button>

            {/* Book Now Button */}
            <button
              id="navbar-book-now-cta"
              onClick={handleOpenBooking}
              className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 border border-amber-400/30 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Stay</span>
            </button>

            {/* Mobile menu button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-stone-900/90 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map(link => {
              const Icon = link.icon;
              const isActive = !showAdminView && activeTab === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-600/30 border border-amber-500/40 text-amber-300 font-semibold'
                      : 'bg-white/5 text-stone-200 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-amber-400" />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <button
              id="mobile-nav-book-btn"
              onClick={handleOpenBooking}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white font-semibold text-sm shadow-md border border-amber-400/30"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Room or Apartment</span>
            </button>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                id="mobile-nav-whatsapp-link"
                href={getWhatsAppLink(whatsapp, 'Hello Sky View Resort, I would like to make an inquiry.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600/90 text-white text-xs font-semibold backdrop-blur-sm border border-emerald-500/30 shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
              <a
                id="mobile-nav-call-link"
                href={getPhoneLink(phone)}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 text-white text-xs font-semibold backdrop-blur-sm border border-white/10 shadow-xs hover:bg-white/20"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Us Now</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
