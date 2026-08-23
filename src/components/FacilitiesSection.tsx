import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { formatRWF, getWhatsAppLink, getPhoneLink } from '../utils/formatters';
import {
  Waves,
  Sparkles,
  Clock,
  ShieldAlert,
  CheckCircle2,
  Phone,
  MessageCircle,
  Calendar,
  Heart,
  Droplets,
  Flame,
  Sun
} from 'lucide-react';

export const FacilitiesSection: React.FC = () => {
  const { facilities, settings, setBookingModalItem, apartments } = useResort();
  const [activeTab, setActiveTab] = useState<'pool' | 'sauna'>('pool');

  const pool = facilities?.pool;
  const sauna = facilities?.sauna;
  const whatsapp = settings?.whatsapp || '+250 788 123 456';
  const phone = settings?.phone || '+250 788 123 456';

  return (
    <section id="pool" className="py-20 bg-stone-900 text-white border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Wellness & Leisure</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Swimming Pool & Finnish Sauna
          </h2>
          <p className="text-stone-300 text-base sm:text-lg">
            Recharge and unwind in our crystal horizon pool overlooking the Rwandan hills, and experience therapeutic cedar sauna & herbal steam baths.
          </p>

          {/* Toggle Tab */}
          <div className="inline-flex p-1.5 rounded-2xl bg-stone-800 border border-stone-700 max-w-sm mx-auto">
            <button
              id="facility-tab-pool"
              onClick={() => setActiveTab('pool')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'pool'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              <Waves className="w-4 h-4" />
              <span>Swimming Pool</span>
            </button>
            <button
              id="facility-tab-sauna"
              onClick={() => setActiveTab('sauna')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'sauna'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>Sauna & Steam</span>
            </button>
          </div>
        </div>

        {/* POOL CONTENT */}
        {activeTab === 'pool' && pool && (
          <div className="space-y-12 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Pool Imagery */}
              <div className="space-y-4">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-800 h-80 sm:h-96">
                  <img
                    src={pool.images[0] || 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80'}
                    alt="Sky View Resort Swimming Pool"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                      <span className="text-xs text-amber-300 uppercase font-semibold">Crystal Waters</span>
                      <h4 className="font-serif-luxury text-xl font-bold text-white">{pool.title}</h4>
                    </div>
                    <span className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                      Open Today
                    </span>
                  </div>
                </div>

                {pool.images.length > 1 && (
                  <div className="grid grid-cols-2 gap-3">
                    {pool.images.slice(1, 3).map((img, idx) => (
                      <div key={idx} className="h-36 rounded-2xl overflow-hidden border border-stone-800">
                        <img src={img} alt="Pool view" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pool Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-2">
                    {pool.title}
                  </h3>
                  <p className="text-amber-400 text-sm font-medium mb-4">{pool.subtitle}</p>
                  <p className="text-stone-300 text-sm leading-relaxed">{pool.description}</p>
                </div>

                {/* Operating Hours & Pricing Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-stone-800/80 rounded-2xl p-4 border border-stone-700 space-y-1">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                      <Clock className="w-4 h-4" />
                      <span>Opening Hours</span>
                    </div>
                    <p className="text-white font-semibold text-sm">{pool.openingHours}</p>
                  </div>

                  <div className="bg-stone-800/80 rounded-2xl p-4 border border-stone-700 space-y-1">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                      <Sun className="w-4 h-4" />
                      <span>Pricing / Access</span>
                    </div>
                    <p className="text-stone-300 text-xs">{pool.pricingInfo}</p>
                  </div>
                </div>

                {/* Included Services */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                    Included Poolside Amenities
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-300">
                    {pool.includedServices.map((srv, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{srv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pool Rules */}
                <div className="bg-stone-950/60 rounded-2xl p-4 border border-stone-800 space-y-2">
                  <div className="flex items-center gap-2 text-stone-400 text-xs font-bold uppercase">
                    <ShieldAlert className="w-4 h-4 text-amber-500" />
                    <span>Pool Guidelines & Safety</span>
                  </div>
                  <ul className="list-disc list-inside text-xs text-stone-400 space-y-1">
                    {pool.rules.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    id="pool-inquire-whatsapp"
                    href={getWhatsAppLink(whatsapp, 'Hello Sky View Resort, I would like to inquire about pool day passes or cabana booking.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>

                  <a
                    id="pool-call-btn"
                    href={getPhoneLink(phone)}
                    className="px-5 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-600 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all"
                  >
                    <Phone className="w-4 h-4 text-amber-400" />
                    <span>Call Front Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SAUNA CONTENT */}
        {activeTab === 'sauna' && sauna && (
          <div id="sauna" className="space-y-12 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Sauna Details */}
              <div className="space-y-6 order-2 lg:order-1">
                <div>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-2">
                    {sauna.title}
                  </h3>
                  <p className="text-amber-400 text-sm font-medium mb-4">{sauna.subtitle}</p>
                  <p className="text-stone-300 text-sm leading-relaxed">{sauna.description}</p>
                </div>

                {/* Operating Hours & Pricing Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-stone-800/80 rounded-2xl p-4 border border-stone-700 space-y-1">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                      <Clock className="w-4 h-4" />
                      <span>Sauna Operating Hours</span>
                    </div>
                    <p className="text-white font-semibold text-sm">{sauna.openingHours}</p>
                  </div>

                  <div className="bg-stone-800/80 rounded-2xl p-4 border border-stone-700 space-y-1">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                      <Flame className="w-4 h-4" />
                      <span>Session Pricing</span>
                    </div>
                    <p className="text-stone-300 text-xs">{sauna.pricingInfo}</p>
                  </div>
                </div>

                {/* Extra Wellness Services */}
                {sauna.extraServices && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
                      Available Wellness & Massage Packages
                    </h4>
                    <div className="space-y-2">
                      {sauna.extraServices.map((extra, idx) => (
                        <div
                          key={idx}
                          className="bg-stone-800/60 rounded-xl p-3 border border-stone-700 flex justify-between items-center text-xs"
                        >
                          <span className="text-stone-200 font-medium">{extra.name}</span>
                          <span className="font-serif-luxury font-bold text-amber-400">
                            {formatRWF(extra.price)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    id="sauna-book-whatsapp"
                    href={getWhatsAppLink(whatsapp, 'Hello Sky View Resort, I would like to book a Sauna & Steam session.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Book Sauna via WhatsApp</span>
                  </a>

                  <a
                    id="sauna-call-btn"
                    href={getPhoneLink(phone)}
                    className="px-5 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-600 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all"
                  >
                    <Phone className="w-4 h-4 text-amber-400" />
                    <span>Call to Reserve</span>
                  </a>
                </div>
              </div>

              {/* Sauna Imagery */}
              <div className="space-y-4 order-1 lg:order-2">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-stone-800 h-80 sm:h-96">
                  <img
                    src={sauna.images[0] || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80'}
                    alt="Sky View Resort Sauna"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div>
                      <span className="text-xs text-amber-300 uppercase font-semibold">Herbal Steam & Cedar Wood</span>
                      <h4 className="font-serif-luxury text-xl font-bold text-white">Therapeutic Finnish Sauna</h4>
                    </div>
                  </div>
                </div>

                {sauna.images.length > 1 && (
                  <div className="grid grid-cols-2 gap-3">
                    {sauna.images.slice(1, 3).map((img, idx) => (
                      <div key={idx} className="h-36 rounded-2xl overflow-hidden border border-stone-800">
                        <img src={img} alt="Sauna interior" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
