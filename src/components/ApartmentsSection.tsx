import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { Apartment } from '../types';
import { formatRWF, getWhatsAppLink } from '../utils/formatters';
import {
  Users,
  Bed,
  Bath,
  Maximize2,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building
} from 'lucide-react';

export const ApartmentsSection: React.FC = () => {
  const { apartments, setBookingModalItem, settings } = useResort();
  const whatsapp = settings?.whatsapp || '+250 788 123 456';

  // Active image gallery index per apartment
  const [activeImageIdx, setActiveImageIdx] = useState<{ [aptId: string]: number }>({});

  const getImageIndex = (aptId: string) => activeImageIdx[aptId] || 0;

  const nextImage = (apt: Apartment, e: React.MouseEvent) => {
    e.stopPropagation();
    const current = getImageIndex(apt.id);
    const next = (current + 1) % apt.images.length;
    setActiveImageIdx(prev => ({ ...prev, [apt.id]: next }));
  };

  const prevImage = (apt: Apartment, e: React.MouseEvent) => {
    e.stopPropagation();
    const current = getImageIndex(apt.id);
    const prev = (current - 1 + apt.images.length) % apt.images.length;
    setActiveImageIdx(prev => ({ ...prev, [apt.id]: prev }));
  };

  return (
    <section id="apartments" className="py-20 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold uppercase tracking-wider">
            <Building className="w-3.5 h-3.5 text-amber-700" />
            <span>Family & Group Hospitality</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
            Exclusive Family Apartments
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Sky View Resort features <strong>exactly 2 premium self-contained family apartments</strong>, tailored for spacious luxury, family comfort, and long or short stays with full kitchen and living amenities.
          </p>
        </div>

        {/* 2 Apartments Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {apartments.map((apt, index) => {
            const currentImg = apt.images[getImageIndex(apt.id)] || apt.images[0];
            const hasMultipleImages = apt.images && apt.images.length > 1;

            return (
              <div
                key={apt.id}
                id={`apartment-card-${apt.id}`}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Image Carousel */}
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-stone-900">
                    <img
                      src={currentImg}
                      alt={apt.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>

                    {/* Unit Badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="px-3 py-1.5 rounded-full bg-stone-900/85 backdrop-blur-md text-amber-400 text-xs font-bold tracking-wider uppercase border border-amber-500/30">
                        {apt.unitNumber || `Apartment ${index + 1}`}
                      </span>
                      {apt.featured && (
                        <span className="px-3 py-1.5 rounded-full bg-amber-700 text-white text-xs font-semibold shadow-xs">
                          Featured Penthouse
                        </span>
                      )}
                    </div>

                    {/* Availability Status */}
                    <div className="absolute top-4 right-4">
                      {apt.isAvailable ? (
                        <span className="px-3 py-1.5 rounded-full bg-emerald-600/90 text-white text-xs font-medium backdrop-blur-md flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                          Available
                        </span>
                      ) : (
                        <span className="px-3 py-1.5 rounded-full bg-red-600/90 text-white text-xs font-medium backdrop-blur-md">
                          Occupied
                        </span>
                      )}
                    </div>

                    {/* Image Controls */}
                    {hasMultipleImages && (
                      <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none">
                        <button
                          onClick={e => prevImage(apt, e)}
                          className="pointer-events-auto p-2 rounded-full bg-stone-900/70 hover:bg-stone-900 text-white transition-all shadow-md cursor-pointer"
                          aria-label="Previous photo"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={e => nextImage(apt, e)}
                          className="pointer-events-auto p-2 rounded-full bg-stone-900/70 hover:bg-stone-900 text-white transition-all shadow-md cursor-pointer"
                          aria-label="Next photo"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {/* Price Ribbon */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                      <div>
                        <span className="text-xs text-stone-300 uppercase tracking-wider block">Price per night</span>
                        <span className="text-2xl sm:text-3xl font-bold font-serif-luxury text-amber-300">
                          {formatRWF(apt.pricePerNight)}
                        </span>
                      </div>
                      <div className="text-right text-xs text-stone-300">
                        <span>Includes Breakfast & WiFi</span>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 space-y-6">
                    <div>
                      <h3 className="font-serif-luxury text-2xl font-bold text-stone-900 mb-2">
                        {apt.name}
                      </h3>
                      <p className="text-stone-600 text-sm leading-relaxed">
                        {apt.description}
                      </p>
                    </div>

                    {/* Apartment Specs Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-stone-100 bg-stone-50/70 rounded-2xl px-4">
                      <div className="flex items-center gap-2 text-stone-700">
                        <Users className="w-4 h-4 text-amber-700 shrink-0" />
                        <span className="text-xs font-medium">Up to {apt.capacity} Guests</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-700">
                        <Bed className="w-4 h-4 text-amber-700 shrink-0" />
                        <span className="text-xs font-medium">{apt.bedrooms} Bedrms ({apt.beds} Beds)</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-700">
                        <Bath className="w-4 h-4 text-amber-700 shrink-0" />
                        <span className="text-xs font-medium">{apt.bathrooms} Bathrooms</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-700">
                        <Maximize2 className="w-4 h-4 text-amber-700 shrink-0" />
                        <span className="text-xs font-medium">{apt.sizeSqM} m² Space</span>
                      </div>
                    </div>

                    {/* Amenities List */}
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                        Apartment Highlights & Amenities
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
                        {apt.amenities.map((amenity, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="p-6 sm:p-8 pt-0 flex flex-col sm:flex-row gap-3">
                  <button
                    id={`book-apartment-btn-${apt.id}`}
                    onClick={() => setBookingModalItem(apt)}
                    className="flex-1 py-3.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book {apt.unitNumber || apt.name}</span>
                  </button>

                  <a
                    id={`whatsapp-apartment-btn-${apt.id}`}
                    href={getWhatsAppLink(
                      whatsapp,
                      `Hello Sky View Resort, I would like to book ${apt.name} (${apt.unitNumber}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
