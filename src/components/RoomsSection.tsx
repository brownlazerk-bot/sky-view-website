import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { Room } from '../types';
import { formatRWF, getWhatsAppLink } from '../utils/formatters';
import {
  Users,
  BedDouble,
  Maximize2,
  Calendar,
  MessageCircle,
  Sparkles,
  Wifi,
  Coffee,
  Tv,
  Check
} from 'lucide-react';

export const RoomsSection: React.FC = () => {
  const { rooms, setBookingModalItem, settings } = useResort();
  const whatsapp = settings?.whatsapp || '+250 788 123 456';

  const [selectedType, setSelectedType] = useState<string>('all');

  const roomTypes = ['all', 'Executive', 'Deluxe', 'Suite', 'Standard'];

  const filteredRooms = selectedType === 'all'
    ? rooms
    : rooms.filter(r => r.type === selectedType);

  return (
    <section id="rooms" className="py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-800 text-xs font-semibold uppercase tracking-wider">
            <BedDouble className="w-3.5 h-3.5 text-amber-700" />
            <span>Short Stays & Relaxation</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
            Guest Rooms & Executive Suites
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Designed for tranquil getaways, business trips, and leisure stopovers in the Seven to Seven area, Rwanda.
          </p>

          {/* Type Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {roomTypes.map(type => (
              <button
                key={type}
                id={`room-filter-${type.toLowerCase()}`}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedType === type
                    ? 'bg-amber-700 text-white shadow-sm'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                }`}
              >
                {type === 'all' ? 'All Rooms' : `${type} Rooms`}
              </button>
            ))}
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map(room => {
            const mainImg = room.images && room.images.length > 0
              ? room.images[0]
              : 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80';

            return (
              <div
                key={room.id}
                id={`room-card-${room.id}`}
                className="bg-stone-50 rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Photo with badges */}
                  <div className="relative h-56 w-full overflow-hidden bg-stone-900">
                    <img
                      src={mainImg}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent"></div>

                    {/* Room Type Pill */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-stone-900/80 backdrop-blur-md text-amber-300 text-xs font-semibold">
                        Room {room.roomNumber} • {room.type}
                      </span>
                    </div>

                    {/* Price Badge */}
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
                      <div>
                        <span className="text-[11px] text-stone-300 uppercase block">Nightly Rate</span>
                        <span className="text-xl font-bold font-serif-luxury text-amber-300">
                          {formatRWF(room.pricePerNight)}
                        </span>
                      </div>
                      <span className="text-[11px] bg-stone-900/70 backdrop-blur-xs px-2 py-0.5 rounded text-stone-200">
                        {room.bedType}
                      </span>
                    </div>
                  </div>

                  {/* Room Details */}
                  <div className="p-5 space-y-4">
                    <div>
                      <h3 className="font-serif-luxury text-xl font-bold text-stone-900">
                        {room.name}
                      </h3>
                      <p className="text-stone-600 text-xs sm:text-sm mt-1 line-clamp-2">
                        {room.description}
                      </p>
                    </div>

                    {/* Quick Specs */}
                    <div className="flex items-center justify-between text-xs text-stone-600 py-2 border-y border-stone-200">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-amber-700" />
                        Max {room.capacity} Guests
                      </span>
                      <span className="flex items-center gap-1">
                        <Maximize2 className="w-3.5 h-3.5 text-amber-700" />
                        {room.sizeSqM} m²
                      </span>
                      <span className="text-emerald-700 font-medium flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        Breakfast incl.
                      </span>
                    </div>

                    {/* Amenities pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {room.amenities.slice(0, 4).map((am, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 bg-white border border-stone-200 rounded text-[11px] text-stone-700"
                        >
                          {am}
                        </span>
                      ))}
                      {room.amenities.length > 4 && (
                        <span className="px-2 py-0.5 bg-stone-200/60 rounded text-[11px] text-stone-600 font-medium">
                          +{room.amenities.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-5 pt-0 flex gap-2">
                  <button
                    id={`book-room-btn-${room.id}`}
                    onClick={() => setBookingModalItem(room)}
                    className="flex-1 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Room</span>
                  </button>

                  <a
                    id={`whatsapp-room-btn-${room.id}`}
                    href={getWhatsAppLink(
                      whatsapp,
                      `Hello Sky View Resort, I would like to inquire about booking ${room.name} (Room ${room.roomNumber}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors flex items-center justify-center"
                    title="Inquire on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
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
