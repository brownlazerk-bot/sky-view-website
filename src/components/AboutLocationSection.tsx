import React from 'react';
import { useResort } from '../context/ResortContext';
import { getWhatsAppLink, getPhoneLink } from '../utils/formatters';
import { Logo } from './Logo';
import {
  MapPin,
  Compass,
  Clock,
  Car,
  Plane,
  Mountain,
  MessageCircle,
  Phone,
  ExternalLink,
  ShieldCheck,
  Award,
  Sparkles
} from 'lucide-react';

export const AboutLocationSection: React.FC = () => {
  const { settings } = useResort();

  const phone = settings?.phone || '+250 788 123 456';
  const whatsapp = settings?.whatsapp || '+250 788 123 456';
  const address = settings?.address || 'Seven to Seven area, Rwanda';

  return (
    <section id="about" className="py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-950 text-xs font-semibold uppercase tracking-wider">
              <Logo size="sm" variant="circle-icon" />
              <span>Authentic Rwandan Hospitality</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight">
              Welcome to Sky View Resort
            </h2>

            <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
              Nestled in the picturesque <strong>Seven to Seven area in Rwanda</strong>, Sky View Resort is a sanctuary created for travelers, families, and locals seeking serenity, exquisite dining, and premium hospitality.
            </p>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Whether you are checking into one of our <strong>2 spacious Family Apartments</strong>, unwinding in a comfortable guest room, dining on fresh Rwandan charcoal brochettes on the terrace, cooling off in our infinity swimming pool, or detoxifying in the cedar sauna, every moment at Sky View Resort is crafted for your utmost relaxation.
            </p>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-200">
                <div className="p-2 rounded-xl bg-amber-700 text-white shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">24/7 Guest Care</h4>
                  <p className="text-stone-500 text-xs mt-0.5">Attentive front desk, secure premises & room service.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-stone-50 border border-stone-200">
                <div className="p-2 rounded-xl bg-amber-700 text-white shrink-0">
                  <Mountain className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 text-sm">Scenic Hillside</h4>
                  <p className="text-stone-500 text-xs mt-0.5">Fresh mountain air and panoramic views of Rwanda's green hills.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Story Visual */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border border-stone-200">
              <img
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"
                alt="Sky View Resort grounds in Rwanda"
                className="w-full h-96 sm:h-[450px] object-cover"
              />
            </div>
            {/* Overlay card */}
            <div className="absolute -bottom-6 -left-6 sm:bottom-6 sm:-left-8 bg-stone-900 text-white p-5 sm:p-6 rounded-2xl shadow-xl border border-stone-800 max-w-xs">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Rwanda Experience</span>
              </div>
              <p className="text-xs text-stone-300">
                "Where Rwandan warmth meets modern resort comfort in the Seven to Seven district."
              </p>
            </div>
          </div>
        </div>

        {/* Location & Directions Card */}
        <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-stone-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>Resort Location & Hours</span>
                </div>
                <h3 className="font-serif-luxury text-3xl font-bold text-white">
                  Find Us in Seven to Seven, Rwanda
                </h3>
                <p className="text-stone-300 text-sm mt-2">
                  Conveniently accessible with ample secure private parking, airport taxi drop-off, and scenic surroundings.
                </p>
              </div>

              <div className="space-y-3 text-sm text-stone-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Address:</span>
                    <span>{address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Opening Hours:</span>
                    <span>Front Desk: 24 Hours • Restaurant & Bar: 6:30 AM – 11:30 PM • Pool & Sauna: 7:00 AM – 9:00 PM</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Transport & Parking:</span>
                    <span>Free on-site secure parking for cars & tour vans. Shuttle arrangements available upon request.</span>
                  </div>
                </div>
              </div>

              {/* Contact Actions */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  id="about-whatsapp-btn"
                  href={getWhatsAppLink(whatsapp, 'Hello Sky View Resort, I would like directions or shuttle assistance to the resort in Seven to Seven.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp for Directions</span>
                </a>

                <a
                  id="about-call-btn"
                  href={getPhoneLink(phone)}
                  className="px-5 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call Front Desk</span>
                </a>
              </div>
            </div>

            {/* Stylized Map View / Directions Box */}
            <div className="bg-stone-800/90 rounded-2xl p-6 border border-stone-700 space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-stone-700">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
                  <span className="font-mono text-xs text-amber-300 font-bold">GPS: -1.9441° S, 30.0619° E</span>
                </div>
                <span className="text-[11px] bg-stone-700 px-2.5 py-0.5 rounded text-stone-300">
                  Seven to Seven • Rwanda
                </span>
              </div>

              <div className="relative h-48 rounded-xl overflow-hidden bg-stone-900 border border-stone-700 flex items-center justify-center text-center p-4">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-full bg-amber-600/30 text-amber-400 flex items-center justify-center mx-auto">
                    <MapPin className="w-6 h-6 animate-bounce" />
                  </div>
                  <h4 className="font-serif-luxury text-base font-bold text-white">Sky View Resort</h4>
                  <p className="text-stone-400 text-xs">Seven to Seven area, Rwanda</p>
                </div>
              </div>

              <a
                id="google-maps-directions-link"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Sky View Resort Seven to Seven Rwanda')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open in Google Maps / Navigation</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
