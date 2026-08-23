import React from 'react';
import { useResort } from '../context/ResortContext';
import { getWhatsAppLink, getPhoneLink } from '../utils/formatters';
import {
  Home,
  UtensilsCrossed,
  Calendar,
  MessageCircle,
  Phone,
  ShoppingBag
} from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const {
    settings,
    apartments,
    rooms,
    setBookingModalItem,
    setActiveTab,
    setShowAdminView,
    cartTotalCount,
    setIsCartOpen
  } = useResort();

  const phone = settings?.phone || '+250 788 123 456';
  const whatsapp = settings?.whatsapp || '+250 788 123 456';

  const handleNav = (tabId: string) => {
    setShowAdminView(false);
    setActiveTab(tabId);
    const el = document.getElementById(tabId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBook = () => {
    setShowAdminView(false);
    if (apartments && apartments.length > 0) {
      setBookingModalItem(apartments[0]);
    } else if (rooms && rooms.length > 0) {
      setBookingModalItem(rooms[0]);
    } else {
      setBookingModalItem(null);
    }
  };

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-white/98 backdrop-blur-md border-t border-stone-200 shadow-2xl py-2 px-3 sm:hidden">
      <div className="grid grid-cols-5 gap-1 items-center">
        {/* 1. Home */}
        <button
          id="mobile-bottom-home"
          onClick={() => handleNav('home')}
          className="flex flex-col items-center justify-center py-1 text-stone-700 hover:text-amber-800 transition-colors"
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-0.5">Home</span>
        </button>

        {/* 2. Menu */}
        <button
          id="mobile-bottom-menu"
          onClick={() => handleNav('restaurant')}
          className="flex flex-col items-center justify-center py-1 text-stone-700 hover:text-amber-800 transition-colors relative"
        >
          <UtensilsCrossed className="w-5 h-5" />
          <span className="text-[10px] font-medium mt-0.5">Menu</span>
          {cartTotalCount > 0 && (
            <span className="absolute top-0 right-3 bg-amber-700 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {cartTotalCount}
            </span>
          )}
        </button>

        {/* 3. Book (Center Elevated Pill) */}
        <button
          id="mobile-bottom-book"
          onClick={handleBook}
          className="flex flex-col items-center justify-center -mt-4"
        >
          <div className="w-12 h-12 rounded-full bg-amber-700 text-white flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
            <Calendar className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-amber-800 mt-0.5">Book</span>
        </button>

        {/* 4. WhatsApp */}
        <a
          id="mobile-bottom-whatsapp"
          href={getWhatsAppLink(whatsapp, 'Hello Sky View Resort, I am contacting you from the website.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-1 text-emerald-600 hover:text-emerald-700 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[10px] font-semibold mt-0.5">WhatsApp</span>
        </a>

        {/* 5. Call */}
        <a
          id="mobile-bottom-call"
          href={getPhoneLink(phone)}
          className="flex flex-col items-center justify-center py-1 text-stone-800 hover:text-amber-800 transition-colors"
        >
          <Phone className="w-5 h-5 text-amber-600" />
          <span className="text-[10px] font-medium mt-0.5">Call</span>
        </a>
      </div>
    </div>
  );
};
