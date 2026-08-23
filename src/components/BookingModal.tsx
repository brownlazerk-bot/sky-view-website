import React, { useState, useEffect } from 'react';
import { useResort } from '../context/ResortContext';
import { Apartment, Room, Booking } from '../types';
import { formatRWF, formatDate, getWhatsAppLink, getPhoneLink } from '../utils/formatters';
import { api } from '../services/api';
import { Logo } from './Logo';
import {
  X,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  Phone,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Upload,
  Copy,
  Check,
  Image as ImageIcon
} from 'lucide-react';

function getTodayString(): string {
  const today = new Date();
  return today.toISOString().split('T')[0];
}

function getTomorrowString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

function calculateNights(startStr: string, endStr: string): number {
  if (!startStr || !endStr) return 1;
  const start = new Date(startStr);
  const end = new Date(endStr);
  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
}

export const BookingModal: React.FC = () => {
  const {
    bookingModalItem,
    setBookingModalItem,
    apartments,
    rooms,
    refreshData,
    settings
  } = useResort();

  // Multi-step: 'details' -> 'payment' -> 'confirmed'
  const [step, setStep] = useState<'details' | 'payment'>('details');

  const [selectedItemId, setSelectedItemId] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [numGuests, setNumGuests] = useState<number>(2);
  const [checkInDate, setCheckInDate] = useState<string>(getTodayString());
  const [checkOutDate, setCheckOutDate] = useState<string>(getTomorrowString());
  const [specialRequests, setSpecialRequests] = useState('');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<string>('MTN Mobile Money (MoMo Pay)');
  const [paymentReference, setPaymentReference] = useState('');
  const [paymentProofImage, setPaymentProofImage] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availabilityChecking, setAvailabilityChecking] = useState(false);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  // Set initial item when opened
  useEffect(() => {
    if (bookingModalItem) {
      setSelectedItemId(bookingModalItem.id);
      setNumGuests(Math.min(2, bookingModalItem.capacity));
      setStep('details');
      setConfirmedBooking(null);
      setErrorMessage(null);
      setPaymentProofImage(null);
      setPaymentReference('');
    }
  }, [bookingModalItem]);

  // Find active item
  const allAccommodations: (Apartment | Room)[] = [...apartments, ...rooms];
  const currentItem = allAccommodations.find(item => item.id === selectedItemId) || bookingModalItem;

  // Calculate pricing
  const nights = calculateNights(checkInDate, checkOutDate);
  const pricePerNight = currentItem ? currentItem.pricePerNight : 0;
  const totalPrice = pricePerNight * nights;

  // Auto-check availability when dates or item change
  useEffect(() => {
    if (!selectedItemId || !checkInDate || !checkOutDate) return;
    let isCancelled = false;

    async function verify() {
      setAvailabilityChecking(true);
      try {
        const res = await api.checkAvailability(selectedItemId, checkInDate, checkOutDate);
        if (!isCancelled) {
          setIsAvailable(res.isAvailable);
          if (!res.isAvailable) {
            setErrorMessage('This accommodation is already booked for the selected dates. Please choose another date or unit.');
          } else {
            setErrorMessage(null);
          }
        }
      } catch (err: any) {
        if (!isCancelled) {
          setIsAvailable(true); // default optimistic if check fails
        }
      } finally {
        if (!isCancelled) setAvailabilityChecking(false);
      }
    }

    verify();
    return () => {
      isCancelled = true;
    };
  }, [selectedItemId, checkInDate, checkOutDate]);

  if (!bookingModalItem && !confirmedBooking) {
    return null;
  }

  const phone = settings?.phone || '+250 788 123 456';
  const whatsapp = settings?.whatsapp || '+250 788 123 456';
  const momoPayCode = settings?.momoPayCode || '182930';
  const momoName = settings?.momoName || 'SKY VIEW RESORT RWANDA';
  const momoPhone = settings?.momoPhone || phone;
  const airtelCode = settings?.airtelMoneyCode || '492019';
  const airtelName = settings?.airtelMoneyName || 'SKY VIEW RESORT';
  const bankName = settings?.bankName || 'Bank of Kigali (BK)';
  const bankAccountNumber = settings?.bankAccountNumber || '00040-00123456-78';
  const bankAccountName = settings?.bankAccountName || 'SKY VIEW RESORT LTD';

  const handleClose = () => {
    setBookingModalItem(null);
    setConfirmedBooking(null);
    setErrorMessage(null);
    setStep('details');
  };

  const handleCopyMomo = () => {
    navigator.clipboard.writeText(momoPayCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Image file is too large. Please upload an image under 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPaymentProofImage(reader.result as string);
      setErrorMessage(null);
    };
    reader.readAsDataURL(file);
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentItem) return;

    if (nights <= 0) {
      setErrorMessage('Check-out date must be after check-in date.');
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage('Please provide your full name and phone number.');
      return;
    }

    setErrorMessage(null);
    setStep('payment');
  };

  const handleSubmitBookingWithPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentItem) return;

    if (!paymentReference.trim() && !paymentProofImage) {
      setErrorMessage('Please enter your MoMo/Bank transaction reference ID or attach your payment screenshot before submitting.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const isApartment = 'bedrooms' in currentItem;
      const newBooking = await api.createBooking({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        customerEmail: customerEmail.trim(),
        numGuests: Number(numGuests),
        checkInDate,
        checkOutDate,
        nights,
        itemType: isApartment ? 'apartment' : 'room',
        itemId: currentItem.id,
        itemName: currentItem.name,
        totalPrice,
        currency: 'RWF',
        specialRequests: specialRequests.trim(),
        status: 'pending',
        paymentStatus: 'paid_proof_attached',
        paymentMethod,
        paymentReference: paymentReference.trim() || 'MoMo Receipt Attached',
        paymentProofImage: paymentProofImage || undefined
      });

      setConfirmedBooking(newBooking);
      await refreshData();
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit booking. Please try again or message our WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Build WhatsApp text
  const getBookingWhatsAppMessage = (b: Booking): string => {
    return `*🏨 SKY VIEW RESORT - NEW RESERVATION & PAYMENT PROOF*

*Booking Ref:* ${b.bookingReference}
*Accommodation:* ${b.itemName}
*Guest Name:* ${b.customerName}
*Phone:* ${b.customerPhone}
*Check-In:* ${formatDate(b.checkInDate)}
*Check-Out:* ${formatDate(b.checkOutDate)} (${b.nights} night${b.nights > 1 ? 's' : ''})
*Guests:* ${b.numGuests} Guest(s)
*Total Paid:* ${formatRWF(b.totalPrice)}

*💳 PAYMENT PROOF DETAILS:*
*Payment Method:* ${b.paymentMethod || 'MTN Mobile Money'}
*Transaction Reference:* ${b.paymentReference || 'Payment verified'}
*Status:* PAID (Screenshot Attached)
${b.specialRequests ? `*Special Requests:* ${b.specialRequests}\n` : ''}
_📎 Note: I am attaching my payment confirmation screenshot to this WhatsApp chat to finalize my reservation._`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div
        id="booking-modal-container"
        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden my-8 border border-stone-200"
      >
        {/* Close Button */}
        <button
          id="close-booking-modal-btn"
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-stone-900/10 hover:bg-stone-900/20 text-stone-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Confirmation State View */}
        {confirmedBooking ? (
          <div className="p-6 sm:p-10 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-in zoom-in-50">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
                Payment Proof Logged & Ready!
              </h3>
              <p className="text-stone-600 text-sm max-w-md mx-auto">
                Thank you, <strong>{confirmedBooking.customerName}</strong>. Your reservation request and payment proof have been registered in our system.
              </p>
            </div>

            {/* Next Step Banner */}
            <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 text-left space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>Final Step: Send to WhatsApp with Payment Screenshot</span>
              </div>
              <p className="text-emerald-800 text-xs leading-relaxed">
                Click the button below to open our official WhatsApp chat (<strong>{whatsapp}</strong>). The reservation details will be pre-filled. <strong>Please attach your payment screenshot in the chat</strong> so our reception team can verify and lock your booking immediately!
              </p>
            </div>

            {/* Booking Details Card */}
            <div className="bg-stone-50 rounded-2xl p-5 sm:p-6 text-left border border-stone-200 space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-stone-200">
                <div>
                  <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">Booking Reference</span>
                  <span className="text-lg font-mono font-bold text-amber-800">{confirmedBooking.bookingReference}</span>
                </div>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-full uppercase">
                  Proof Attached
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs text-stone-700">
                <div>
                  <span className="text-stone-400 block mb-0.5">Accommodation</span>
                  <span className="font-semibold text-stone-900">{confirmedBooking.itemName}</span>
                </div>
                <div>
                  <span className="text-stone-400 block mb-0.5">Guests</span>
                  <span className="font-semibold text-stone-900">{confirmedBooking.numGuests} Guest(s)</span>
                </div>
                <div>
                  <span className="text-stone-400 block mb-0.5">Check-In</span>
                  <span className="font-semibold text-stone-900">{formatDate(confirmedBooking.checkInDate)}</span>
                </div>
                <div>
                  <span className="text-stone-400 block mb-0.5">Check-Out</span>
                  <span className="font-semibold text-stone-900">{formatDate(confirmedBooking.checkOutDate)} ({confirmedBooking.nights} nights)</span>
                </div>
              </div>

              {/* Payment Info */}
              <div className="pt-2 border-t border-stone-200 text-xs grid grid-cols-2 gap-2">
                <div>
                  <span className="text-stone-400 block mb-0.5">Payment Method</span>
                  <span className="font-semibold text-stone-900">{confirmedBooking.paymentMethod}</span>
                </div>
                <div>
                  <span className="text-stone-400 block mb-0.5">Transaction Ref</span>
                  <span className="font-semibold font-mono text-stone-900">{confirmedBooking.paymentReference}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-between items-center text-stone-900">
                <span className="font-medium text-xs">Total Amount Paid</span>
                <span className="text-xl font-bold font-serif-luxury text-amber-800">
                  {formatRWF(confirmedBooking.totalPrice)}
                </span>
              </div>
            </div>

            {/* Primary Action: Send to WhatsApp */}
            <div className="space-y-3 pt-2">
              <a
                id="confirm-modal-whatsapp-btn"
                href={getWhatsAppLink(whatsapp, getBookingWhatsAppMessage(confirmedBooking))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-3 shadow-lg hover:shadow-emerald-600/30 transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send to WhatsApp with Payment Proof</span>
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  id="confirm-modal-call-btn"
                  href={getPhoneLink(phone)}
                  className="py-3 px-4 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call Front Desk ({phone})</span>
                </a>

                <button
                  id="done-booking-btn"
                  onClick={handleClose}
                  className="py-3 px-4 rounded-xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  Back to Website
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Multi-Step Booking Form View */
          <div>
            {/* Header banner */}
            <div className="bg-stone-900 text-white p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
                  <Logo size="sm" variant="circle-icon" />
                  <span>Reserve & Pay First</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-stone-400 font-medium">
                  <span className={`px-2 py-0.5 rounded-md ${step === 'details' ? 'bg-amber-700 text-white font-bold' : 'bg-stone-800 text-stone-400'}`}>
                    1. Details
                  </span>
                  <span>→</span>
                  <span className={`px-2 py-0.5 rounded-md ${step === 'payment' ? 'bg-amber-700 text-white font-bold' : 'bg-stone-800 text-stone-400'}`}>
                    2. Payment
                  </span>
                </div>
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold">
                {step === 'details' ? 'Book at Sky View Resort' : 'Pay & Attach Screenshot'}
              </h3>
              <p className="text-stone-300 text-xs mt-1">
                Seven to Seven area • Secure MoMo Pay & WhatsApp direct confirmation.
              </p>
            </div>

            {/* Error banner if any */}
            {errorMessage && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Step 1: Stay Details Form */}
            {step === 'details' ? (
              <form onSubmit={handleProceedToPayment} className="p-6 sm:p-7 space-y-5">
                {/* Unit Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                    Select Room or Family Apartment
                  </label>
                  <select
                    id="booking-form-item-select"
                    value={selectedItemId}
                    onChange={e => setSelectedItemId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium focus:ring-2 focus:ring-amber-700 focus:border-amber-700 outline-hidden"
                  >
                    <optgroup label="Family Apartments (2 Available)">
                      {apartments.map(apt => (
                        <option key={apt.id} value={apt.id}>
                          {apt.unitNumber || apt.name} — {apt.name} ({formatRWF(apt.pricePerNight)}/night)
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Guest Rooms & Suites">
                      {rooms.map(room => (
                        <option key={room.id} value={room.id}>
                          Room {room.roomNumber} ({room.type}) — {room.name} ({formatRWF(room.pricePerNight)}/night)
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {/* Date Pickers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                      Check-In Date
                    </label>
                    <input
                      id="booking-form-checkin"
                      type="date"
                      min={getTodayString()}
                      value={checkInDate}
                      onChange={e => setCheckInDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                      Check-Out Date
                    </label>
                    <input
                      id="booking-form-checkout"
                      type="date"
                      min={checkInDate || getTodayString()}
                      value={checkOutDate}
                      onChange={e => setCheckOutDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-stone-50 text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>
                </div>

                {/* Guests Count */}
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                    Number of Guests (Max {currentItem?.capacity || 6})
                  </label>
                  <input
                    id="booking-form-guests"
                    type="number"
                    min="1"
                    max={currentItem?.capacity || 6}
                    value={numGuests}
                    onChange={e => setNumGuests(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                    required
                  />
                </div>

                {/* Customer Contact Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-stone-100">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="booking-form-name"
                      type="text"
                      placeholder="e.g. Jean-Luc Habimana"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                      Phone / WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="booking-form-phone"
                      type="tel"
                      placeholder="+250 788 000 000"
                      value={customerPhone}
                      onChange={e => setCustomerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="booking-form-email"
                    type="email"
                    placeholder="name@example.com"
                    value={customerEmail}
                    onChange={e => setCustomerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                  />
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                    Special Requests (Airport transfer, early check-in, dietary, etc.)
                  </label>
                  <textarea
                    id="booking-form-requests"
                    rows={2}
                    placeholder="Let us know how we can make your stay special..."
                    value={specialRequests}
                    onChange={e => setSpecialRequests(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm focus:ring-2 focus:ring-amber-700 outline-hidden resize-none"
                  ></textarea>
                </div>

                {/* Price Breakdown Banner */}
                <div className="bg-amber-50/80 rounded-2xl p-4 border border-amber-200/80 flex justify-between items-center">
                  <div>
                    <span className="text-xs text-amber-900 block">
                      {nights} Night{nights > 1 ? 's' : ''} × {formatRWF(pricePerNight)}
                    </span>
                    <span className="text-[11px] text-amber-700 flex items-center gap-1 mt-0.5">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Includes breakfast, pool access & WiFi
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-amber-800 font-medium block">Total Stay Price</span>
                    <span className="text-xl font-serif-luxury font-bold text-amber-900">
                      {formatRWF(totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Next Step Button */}
                <div className="pt-2">
                  <button
                    id="booking-form-proceed-btn"
                    type="submit"
                    disabled={isAvailable === false || availabilityChecking}
                    className="w-full py-3.5 rounded-xl bg-amber-700 hover:bg-amber-800 disabled:bg-stone-400 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Proceed to Payment ({formatRWF(totalPrice)})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              /* Step 2: Payment & Screenshot Upload View */
              <form onSubmit={handleSubmitBookingWithPayment} className="p-6 sm:p-7 space-y-5">
                {/* Stay Summary Chip */}
                <div className="bg-stone-100 rounded-2xl p-4 flex justify-between items-center border border-stone-200">
                  <div>
                    <span className="text-xs text-stone-500 block">Reservation for {customerName}</span>
                    <span className="font-bold text-stone-900 text-sm">{currentItem?.name}</span>
                    <span className="text-[11px] text-stone-600 block mt-0.5">
                      {formatDate(checkInDate)} to {formatDate(checkOutDate)} ({nights} night{nights > 1 ? 's' : ''})
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] text-amber-800 uppercase font-bold block">Amount to Pay</span>
                    <span className="text-xl font-bold font-serif-luxury text-amber-900">
                      {formatRWF(totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Pay-First Policy Card with Admin Accounts */}
                <div className="bg-amber-50/90 border border-amber-300 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wide">
                    <CreditCard className="w-4 h-4 text-amber-700" />
                    <span>Pay First to Resort Accounts (Rwanda)</span>
                  </div>

                  <p className="text-xs text-amber-950 leading-relaxed">
                    Please make the payment of <strong>{formatRWF(totalPrice)}</strong> to our official MTN MoMo Pay merchant code or Airtel Money below:
                  </p>

                  {/* MoMo Pay Code Box */}
                  <div className="bg-white rounded-xl p-3 border border-amber-300/80 flex items-center justify-between shadow-xs">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-stone-500 block">
                        MTN Mobile Money (MoMo Pay)
                      </span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-base font-mono font-bold text-stone-900">
                          Code: {momoPayCode}
                        </span>
                        <span className="text-xs text-stone-500">({momoName})</span>
                      </div>
                      <span className="text-[11px] text-amber-800 block mt-0.5 font-mono">
                        Dial: *182*8*1*{momoPayCode}#
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyMomo}
                      className="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                  </div>

                  {/* Additional accounts */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700 pt-1">
                    <div className="p-2.5 rounded-lg bg-white/80 border border-stone-200">
                      <span className="font-bold text-red-600 block text-[11px] uppercase">Airtel Money</span>
                      <span className="font-mono font-semibold text-stone-900">Code: {airtelCode}</span>
                      <span className="text-stone-500 block text-[10px]">Name: {airtelName}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-white/80 border border-stone-200">
                      <span className="font-bold text-blue-600 block text-[11px] uppercase">{bankName}</span>
                      <span className="font-mono font-semibold text-stone-900">{bankAccountNumber}</span>
                      <span className="text-stone-500 block text-[10px]">Name: {bankAccountName}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                    Select Your Payment Method <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['MTN Mobile Money (MoMo Pay)', 'Airtel Money', 'Bank Transfer (BK)'].map(method => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-amber-100 border-amber-600 text-amber-950 font-bold shadow-xs'
                            : 'bg-stone-50 border-stone-200 text-stone-700'
                        }`}
                      >
                        {method.split(' ')[0]} {method.includes('MoMo') ? 'MoMo' : method.includes('Airtel') ? 'Airtel' : 'Bank'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Transaction Reference Input */}
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    Transaction ID / MoMo SMS Reference <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. TXN-98472918 or Phone used to send payment"
                    value={paymentReference}
                    onChange={e => setPaymentReference(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                    required
                  />
                  <span className="text-[11px] text-stone-500 mt-1 block">
                    Enter the SMS Confirmation ID or Phone Number from your Mobile Money transfer.
                  </span>
                </div>

                {/* Upload Payment Screenshot */}
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    Attach Payment Screenshot Proof <span className="text-amber-700 font-semibold">(Recommended)</span>
                  </label>

                  {paymentProofImage ? (
                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={paymentProofImage}
                          alt="Payment Screenshot Preview"
                          className="w-14 h-14 rounded-xl object-cover border border-emerald-400 shadow-xs"
                        />
                        <div>
                          <span className="text-xs font-bold text-emerald-900 block flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Screenshot Attached
                          </span>
                          <span className="text-[11px] text-emerald-700">Ready to forward to WhatsApp</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPaymentProofImage(null)}
                        className="p-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 text-xs font-medium cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-stone-300 hover:border-amber-500 rounded-2xl bg-stone-50 hover:bg-amber-50/40 transition-colors cursor-pointer text-center">
                      <Upload className="w-6 h-6 text-stone-400 mb-1" />
                      <span className="text-xs font-bold text-stone-800">
                        Click or drag to upload payment screenshot
                      </span>
                      <span className="text-[11px] text-stone-500 mt-0.5">
                        MoMo confirmation SMS screenshot, bank receipt, or app transaction slip (PNG, JPG)
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {/* Notice before WhatsApp dispatch */}
                <div className="bg-stone-100 rounded-xl p-3 text-[11px] text-stone-600 leading-relaxed flex items-start gap-2">
                  <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    When you click submit, your booking will be created and you will be redirected to WhatsApp (<strong>{whatsapp}</strong>) to send your booking and attach this screenshot for instant confirmation.
                  </span>
                </div>

                {/* Navigation Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className="py-3.5 px-4 rounded-xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-100 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Details</span>
                  </button>

                  <button
                    id="booking-submit-pay-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-400 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{isSubmitting ? 'Verifying & Saving...' : 'Submit & Go to WhatsApp'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
