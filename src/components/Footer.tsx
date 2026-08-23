import React from 'react';
import { useResort } from '../context/ResortContext';
import { getWhatsAppLink, getPhoneLink } from '../utils/formatters';
import {
  Compass,
  Phone,
  MessageCircle,
  Mail,
  MapPin
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings, setActiveTab, setShowAdminView, isAdminLoggedIn } = useResort();

  const phone = settings?.phone || '+250 788 123 456';
  const whatsapp = settings?.whatsapp || '+250 788 123 456';
  const email = settings?.email || 'info@skyviewresort.rw';
  const address = settings?.address || 'Seven to Seven area, Rwanda';

  const scrollTo = (id: string) => {
    setShowAdminView(false);
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-900 flex items-center justify-center text-white shadow-md">
                <Compass className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <span className="font-serif-luxury text-xl font-bold text-white block leading-none">
                  {settings?.resortName || 'Sky View Resort'}
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-amber-400 block mt-1">
                  Seven to Seven • Rwanda
                </span>
              </div>
            </div>

            <p className="text-stone-400 text-xs leading-relaxed">
              A serene haven in Rwanda providing 2 exclusive family apartments, guest rooms, authentic Rwandan culinary dishes, craft bar, scenic pool, and Finnish sauna.
            </p>

            <div className="pt-1 flex items-center gap-2 text-xs text-amber-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Open 24/7 for Reservations</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Accommodations & Dining
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={() => scrollTo('apartments')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  2 Family Apartments
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('rooms')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Guest Rooms & Suites
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('restaurant')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Rwandan Specialties & Brochettes
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('restaurant')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Bar, Craft Beers & Cocktails
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('pool')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Swimming Pool & Day Passes
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('pool')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Sauna & Wellness Baths
                </button>
              </li>
            </ul>
          </div>

          {/* Resort Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Resort Experience
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={() => scrollTo('gallery')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Resort Photo Gallery
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('about')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  About Seven to Seven, Rwanda
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('reviews')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Guest Testimonials
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('contact')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Location & Driving Directions
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contact Desk
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={getPhoneLink(phone)} className="hover:text-white transition-colors">{phone}</a>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={getWhatsAppLink(whatsapp, 'Hello Sky View Resort')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 text-emerald-300 transition-colors font-medium"
                >
                  WhatsApp: {whatsapp}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">{email}</a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} Sky View Resort • Seven to Seven, Rwanda. All rights reserved.</p>

          <div className="flex items-center gap-4 text-stone-600">
            <span>Seven to Seven Area • Rwanda</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
