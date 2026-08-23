import React, { useState, useEffect } from 'react';
import { useResort } from '../context/ResortContext';
import { getWhatsAppLink, getPhoneLink, getTodayString, getTomorrowString } from '../utils/formatters';
import { Logo } from './Logo';
import {
  Calendar,
  UtensilsCrossed,
  MessageCircle,
  Phone,
  Search,
  BedDouble,
  Sparkles,
  Award,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const {
    settings,
    apartments,
    rooms,
    setBookingModalItem,
    setIsCartOpen,
    setActiveTab
  } = useResort();

  const [searchCheckIn, setSearchCheckIn] = useState(getTodayString());
  const [searchCheckOut, setSearchCheckOut] = useState(getTomorrowString());
  const [searchGuests, setSearchGuests] = useState('2');
  const [searchType, setSearchType] = useState<'all' | 'apartment' | 'room'>('all');

  // Multi-image auto-slider
  const heroImages: string[] = (settings?.heroImages && settings.heroImages.length > 0)
    ? settings.heroImages
    : [settings?.heroImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80'];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideIntervalMs = Math.max(3, settings?.heroAutoSlideInterval || 5) * 1000;

  useEffect(() => {
    if (heroImages.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroImages.length);
    }, slideIntervalMs);
    return () => clearInterval(interval);
  }, [heroImages.length, isPaused, slideIntervalMs]);

  // Keep index within bounds if list length changes
  useEffect(() => {
    if (currentSlide >= heroImages.length) {
      setCurrentSlide(0);
    }
  }, [heroImages.length, currentSlide]);

  const handlePrevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % heroImages.length);
  };

  const phone = settings?.phone || '+250 788 123 456';
  const whatsapp = settings?.whatsapp || '+250 788 123 456';

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchType === 'apartment' && apartments.length > 0) {
      setBookingModalItem(apartments[0]);
    } else if (searchType === 'room' && rooms.length > 0) {
      setBookingModalItem(rooms[0]);
    } else if (apartments.length > 0) {
      setBookingModalItem(apartments[0]);
    }
  };

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const elem = document.getElementById(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[90vh] flex flex-col justify-between bg-stone-950 text-white overflow-hidden group"
    >
      {/* Background Images Stack with Smooth Crossfade & Subtle Ken-Burns Zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {heroImages.map((imgUrl, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={`${imgUrl}-${idx}`}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-1' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={imgUrl}
                alt={`Sky View Resort Scenic Slide ${idx + 1}`}
                className={`w-full h-full object-cover object-center transform transition-transform duration-7000 ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
              />
            </div>
          );
        })}
        {/* Cinematic Gradient Overlays for High Legibility */}
        <div className="absolute inset-0 z-2 bg-gradient-to-t from-stone-950 via-stone-950/75 to-stone-900/60 pointer-events-none"></div>
        <div className="absolute inset-0 z-2 bg-radial-gradient from-transparent to-stone-950/80 pointer-events-none"></div>
      </div>

      {/* Manual Slide Navigation Arrows (Appear elegantly on hover/touch) */}
      {heroImages.length > 1 && (
        <>
          <button
            id="hero-slide-prev-btn"
            type="button"
            onClick={handlePrevSlide}
            aria-label="Previous Slide"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-stone-900/60 hover:bg-amber-600/90 text-white border border-white/15 backdrop-blur-md flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            id="hero-slide-next-btn"
            type="button"
            onClick={handleNextSlide}
            aria-label="Next Slide"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-stone-900/60 hover:bg-amber-600/90 text-white border border-white/15 backdrop-blur-md flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6">
          {/* Circular Brand Emblem Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-stone-900/70 border border-amber-500/40 backdrop-blur-md shadow-lg animate-in fade-in slide-in-from-bottom-2">
            <Logo size="sm" variant="circle-emblem" />
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-white tracking-wide uppercase">Sky View Resort</span>
              <span className="text-[10px] text-amber-400 font-semibold tracking-wider uppercase">Seven to Seven • Rwanda</span>
            </div>
          </div>

          {/* Main Title & Tagline */}
          <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
            {settings?.heroTitle || 'Relax. Stay. Dine. Enjoy.'}
          </h1>

          <p className="text-lg sm:text-xl text-stone-200 font-light leading-relaxed max-w-2xl">
            {settings?.heroSubtitle ||
              'Experience comfort, relaxation and great hospitality at Sky View Resort. Enjoy luxury family apartments, cozy guest rooms, authentic Rwandan dining, swimming pool, sauna, and panoramic hillside views.'}
          </p>

          {/* Core Four Hero Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {/* 1. Book Now */}
            <button
              id="hero-book-now-btn"
              onClick={() => {
                if (apartments.length > 0) setBookingModalItem(apartments[0]);
                else if (rooms.length > 0) setBookingModalItem(rooms[0]);
              }}
              className="px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm shadow-lg hover:shadow-amber-600/30 transition-all flex items-center gap-2.5 cursor-pointer transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Accommodation</span>
            </button>

            {/* 2. Order Food */}
            <button
              id="hero-order-food-btn"
              onClick={() => {
                scrollToSection('restaurant');
                setIsCartOpen(true);
              }}
              className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 font-semibold text-sm transition-all flex items-center gap-2.5 cursor-pointer"
            >
              <UtensilsCrossed className="w-4 h-4 text-amber-400" />
              <span>Order Food & Drinks</span>
            </button>

            {/* 3. WhatsApp Us */}
            <a
              id="hero-whatsapp-btn"
              href={getWhatsAppLink(whatsapp, 'Hello Sky View Resort, I would like to make a reservation or inquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>

            {/* 4. Call Us */}
            <a
              id="hero-call-btn"
              href={getPhoneLink(phone)}
              className="px-5 py-3.5 rounded-xl bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-stone-700 font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call Us</span>
            </a>
          </div>

          {/* Quick Value Highlights */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-stone-800/80 text-stone-300 text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>2 Family Apartments</span>
            </div>
            <div className="flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Executive Rooms</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Pool & Steam Sauna</span>
            </div>
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Rwandan Restaurant & Bar</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Slides Indicator Bars & Floating Availability Booking Search Bar */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-8 space-y-4">
        {/* Slide Selector Indicators */}
        {heroImages.length > 1 && (
          <div className="flex items-center justify-center sm:justify-start gap-2">
            {heroImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                  idx === currentSlide
                    ? 'w-10 bg-amber-400 shadow-md shadow-amber-400/50'
                    : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}

        <form
          onSubmit={handleSearchSubmit}
          className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xl border border-stone-200 text-stone-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
        >
          {/* Check-In */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
              Check-In Date
            </label>
            <div className="relative">
              <input
                id="hero-search-checkin"
                type="date"
                value={searchCheckIn}
                min={getTodayString()}
                onChange={e => setSearchCheckIn(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-sm font-medium focus:ring-2 focus:ring-amber-600 focus:border-amber-600 outline-hidden"
                required
              />
            </div>
          </div>

          {/* Check-Out */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
              Check-Out Date
            </label>
            <div className="relative">
              <input
                id="hero-search-checkout"
                type="date"
                value={searchCheckOut}
                min={searchCheckIn || getTodayString()}
                onChange={e => setSearchCheckOut(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-sm font-medium focus:ring-2 focus:ring-amber-600 focus:border-amber-600 outline-hidden"
                required
              />
            </div>
          </div>

          {/* Accommodation Type */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
              Stay Type
            </label>
            <select
              id="hero-search-type"
              value={searchType}
              onChange={e => setSearchType(e.target.value as any)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-sm font-medium focus:ring-2 focus:ring-amber-600 focus:border-amber-600 outline-hidden"
            >
              <option value="all">All Accommodations</option>
              <option value="apartment">Family Apartment (2 Available)</option>
              <option value="room">Guest Room (Short Stays)</option>
            </select>
          </div>

          {/* Guests */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
              Guests
            </label>
            <div className="relative">
              <select
                id="hero-search-guests"
                value={searchGuests}
                onChange={e => setSearchGuests(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-sm font-medium focus:ring-2 focus:ring-amber-600 focus:border-amber-600 outline-hidden"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6+ Guests (Family)</option>
              </select>
            </div>
          </div>

          {/* Search Button */}
          <div>
            <button
              id="hero-search-availability-btn"
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Check Availability</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
