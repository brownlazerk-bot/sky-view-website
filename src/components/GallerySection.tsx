import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { GalleryItem } from '../types';
import {
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Maximize2
} from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { gallery } = useResort();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'apartments', label: 'Family Apartments' },
    { id: 'rooms', label: 'Guest Rooms' },
    { id: 'restaurant', label: 'Restaurant & Dishes' },
    { id: 'bar', label: 'Bar & Lounge' },
    { id: 'pool', label: 'Swimming Pool' },
    { id: 'sauna', label: 'Sauna & Spa' },
    { id: 'resort', label: 'Resort Grounds & Views' }
  ];

  const filteredGallery = activeCategory === 'all'
    ? gallery
    : gallery.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
  };

  const prevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
  };

  return (
    <section id="gallery" className="py-20 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-stone-200 text-stone-800 text-xs font-semibold uppercase tracking-wider">
            <Images className="w-3.5 h-3.5 text-amber-700" />
            <span>Visual Tour</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
            Resort Photo Gallery
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Explore authentic images of our 2 family apartments, cozy guest rooms, culinary creations, poolside deck, sauna retreat, and stunning Rwandan vistas.
          </p>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                id={`gallery-cat-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-amber-700 text-white shadow-xs'
                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredGallery.map((item, idx) => (
            <div
              key={item.id}
              id={`gallery-card-${item.id}`}
              onClick={() => openLightbox(idx)}
              className="relative h-64 rounded-2xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-md border border-stone-200 bg-stone-900"
            >
              <img
                src={item.imageUrl || item.url}
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400">
                  {item.category}
                </span>
                <p className="text-xs font-medium line-clamp-2 mt-0.5">{item.caption}</p>
                <div className="pt-2 flex justify-end">
                  <div className="p-1.5 rounded-full bg-white/20 backdrop-blur-xs">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <button
            id="close-lightbox-btn"
            onClick={closeLightbox}
            className="absolute top-5 right-5 p-2 rounded-full bg-stone-800/80 hover:bg-stone-700 text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            id="prev-lightbox-btn"
            onClick={prevLightbox}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-stone-800/80 hover:bg-stone-700 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            id="next-lightbox-btn"
            onClick={nextLightbox}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-stone-800/80 hover:bg-stone-700 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center space-y-3">
            <img
              src={filteredGallery[lightboxIndex].imageUrl || filteredGallery[lightboxIndex].url}
              alt={filteredGallery[lightboxIndex].caption}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-stone-800"
            />
            <div className="text-center text-white space-y-0.5">
              <span className="text-xs text-amber-400 uppercase font-bold tracking-wider">
                {filteredGallery[lightboxIndex].category} • {lightboxIndex + 1} / {filteredGallery.length}
              </span>
              <p className="text-sm text-stone-200">{filteredGallery[lightboxIndex].caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
