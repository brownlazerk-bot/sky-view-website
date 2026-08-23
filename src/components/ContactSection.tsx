import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { getWhatsAppLink, getPhoneLink } from '../utils/formatters';
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { settings } = useResort();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Accommodation Inquiry');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const resortPhone = settings?.phone || '+250 788 123 456';
  const resortWhatsApp = settings?.whatsapp || '+250 788 123 456';
  const resortEmail = settings?.email || 'info@skyviewresort.rw';
  const resortAddress = settings?.address || 'Seven to Seven area, Rwanda';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-stone-100 text-stone-800 text-xs font-semibold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5 text-amber-700" />
            <span>Connect With Us</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900">
            Contact Sky View Resort
          </h2>
          <p className="text-stone-600 text-base sm:text-lg">
            Have questions about apartment availability, restaurant reservations, events, or transport in Rwanda? We are available 24/7.
          </p>
        </div>

        {/* Contact Cards & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Communication Cards */}
          <div className="space-y-4 lg:col-span-1">
            {/* WhatsApp Card */}
            <a
              id="contact-card-whatsapp"
              href={getWhatsAppLink(resortWhatsApp, 'Hello Sky View Resort, I would like to get in touch regarding a general inquiry.')}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 rounded-2xl bg-emerald-50 border border-emerald-200 hover:border-emerald-400 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">Fastest Response</span>
                  <h4 className="font-bold text-stone-900 text-base">WhatsApp Chat</h4>
                  <p className="text-emerald-700 font-semibold text-xs mt-0.5">{resortWhatsApp}</p>
                </div>
              </div>
            </a>

            {/* Direct Phone Card */}
            <a
              id="contact-card-phone"
              href={getPhoneLink(resortPhone)}
              className="block p-6 rounded-2xl bg-stone-50 border border-stone-200 hover:border-amber-400 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-stone-900 text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">Direct Line</span>
                  <h4 className="font-bold text-stone-900 text-base">Call Front Desk</h4>
                  <p className="text-stone-700 font-semibold text-xs mt-0.5">{resortPhone}</p>
                </div>
              </div>
            </a>

            {/* Email Card */}
            <a
              id="contact-card-email"
              href={`mailto:${resortEmail}`}
              className="block p-6 rounded-2xl bg-stone-50 border border-stone-200 hover:border-amber-400 hover:shadow-md transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-700 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">Email Inquiries</span>
                  <h4 className="font-bold text-stone-900 text-base">Send An Email</h4>
                  <p className="text-stone-700 font-semibold text-xs mt-0.5">{resortEmail}</p>
                </div>
              </div>
            </a>

            {/* Location Card */}
            <div className="p-6 rounded-2xl bg-stone-900 text-white border border-stone-800">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="w-5 h-5 text-amber-400" />
                <h4 className="font-bold text-sm">Resort Location</h4>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">{resortAddress}</p>
              <div className="mt-3 pt-3 border-t border-stone-800 text-[11px] text-amber-300">
                Front desk open 24 hours daily.
              </div>
            </div>
          </div>

          {/* Contact Message Form */}
          <div className="lg:col-span-2 bg-stone-50 rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-sm">
            <h3 className="font-serif-luxury text-2xl font-bold text-stone-900 mb-2">
              Send us a Message
            </h3>
            <p className="text-stone-600 text-xs sm:text-sm mb-6">
              Fill in your inquiry details below and our team will get in touch with you promptly.
            </p>

            {isSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-2 animate-in fade-in">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-stone-900">Message Delivered!</h4>
                <p className="text-xs text-stone-600">
                  Thank you, <strong>{name}</strong>. We have received your inquiry and will reply shortly via phone or email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-form-name"
                      type="text"
                      placeholder="e.g. Paul Kagabo"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Phone / WhatsApp <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-form-phone"
                      type="tel"
                      placeholder="+250 788 000 000"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="contact-form-email"
                      type="email"
                      placeholder="paul@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:ring-2 focus:ring-amber-700 outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Inquiry Subject
                    </label>
                    <select
                      id="contact-form-subject"
                      value={subject}
                      onChange={e => setSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:ring-2 focus:ring-amber-700 outline-hidden"
                    >
                      <option value="Accommodation Inquiry">Family Apartment Booking</option>
                      <option value="Guest Room Booking">Guest Room Booking</option>
                      <option value="Restaurant & Table">Restaurant / Catering Reservation</option>
                      <option value="Pool & Sauna Day Pass">Pool & Sauna Day Pass</option>
                      <option value="Airport Shuttle">Airport Transportation & Directions</option>
                      <option value="Other Inquiry">Other Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    Your Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="contact-form-message"
                    rows={4}
                    placeholder="How can we assist you?"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-xs sm:text-sm focus:ring-2 focus:ring-amber-700 outline-hidden resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  id="contact-form-submit-btn"
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
