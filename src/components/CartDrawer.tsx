import React, { useState } from 'react';
import { useResort } from '../context/ResortContext';
import { FoodOrder, OrderStatus } from '../types';
import { formatRWF, getWhatsAppLink, getPhoneLink } from '../utils/formatters';
import { api } from '../services/api';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  AlertCircle,
  Sparkles,
  Utensils,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Upload,
  Copy,
  Check
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    refreshData,
    settings
  } = useResort();

  // Multi-step: 'details' -> 'payment' -> 'placed'
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'payment'>('details');

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'table' | 'room' | 'takeaway'>('table');
  const [locationNumber, setLocationNumber] = useState('Table 1');
  const [orderNotes, setOrderNotes] = useState('');

  // Payment details
  const [paymentMethod, setPaymentMethod] = useState('MTN Mobile Money (MoMo Pay)');
  const [paymentReference, setPaymentReference] = useState('');
  const [paymentProofImage, setPaymentProofImage] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<FoodOrder | null>(null);

  if (!isCartOpen) return null;

  const phone = settings?.phone || '+250 788 123 456';
  const whatsapp = settings?.whatsapp || '+250 788 123 456';
  const momoPayCode = settings?.momoPayCode || '182930';
  const momoName = settings?.momoName || 'SKY VIEW RESORT RWANDA';
  const airtelCode = settings?.airtelMoneyCode || '492019';
  const airtelName = settings?.airtelMoneyName || 'SKY VIEW RESORT';
  const bankName = settings?.bankName || 'Bank of Kigali (BK)';
  const bankAccountNumber = settings?.bankAccountNumber || '00040-00123456-78';
  const bankAccountName = settings?.bankAccountName || 'SKY VIEW RESORT LTD';

  const handleClose = () => {
    setIsCartOpen(false);
  };

  const handleResetAfterOrder = () => {
    setPlacedOrder(null);
    clearCart();
    setCheckoutStep('details');
    setPaymentProofImage(null);
    setPaymentReference('');
    setIsCartOpen(false);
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
    if (cart.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage('Please provide your name and contact phone number.');
      return;
    }

    if (!locationNumber.trim() && deliveryType !== 'takeaway') {
      setErrorMessage('Please specify your Table number or Room number.');
      return;
    }

    setErrorMessage(null);
    setCheckoutStep('payment');
  };

  const handleSubmitOrderWithPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!paymentReference.trim() && !paymentProofImage) {
      setErrorMessage('Please enter your MoMo transaction reference ID or attach your payment screenshot before submitting.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const order = await api.createOrder({
        customerName: customerName.trim(),
        customerPhone: customerPhone.trim(),
        deliveryType,
        locationNumber: deliveryType === 'takeaway' ? 'Takeaway / Pickup' : locationNumber.trim(),
        items: cart,
        subtotal: cartSubtotal,
        serviceCharge: 0,
        total: cartSubtotal,
        currency: 'RWF',
        notes: orderNotes.trim(),
        status: 'NEW',
        paymentStatus: 'paid_proof_attached',
        paymentMethod,
        paymentReference: paymentReference.trim() || 'MoMo Receipt Attached',
        paymentProofImage: paymentProofImage || undefined
      });

      setPlacedOrder(order);
      clearCart();
      await refreshData();
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to submit order. Please try again or WhatsApp us.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusStepIndex = (status: OrderStatus): number => {
    const steps: OrderStatus[] = ['NEW', 'ACCEPTED', 'PREPARING', 'READY', 'SERVED', 'COMPLETED'];
    const idx = steps.indexOf(status);
    return idx === -1 ? 0 : idx;
  };

  const statusSteps: { key: OrderStatus; label: string }[] = [
    { key: 'NEW', label: 'Received' },
    { key: 'ACCEPTED', label: 'Accepted' },
    { key: 'PREPARING', label: 'Kitchen Preparing' },
    { key: 'READY', label: 'Ready' },
    { key: 'SERVED', label: 'Served' }
  ];

  // Build WhatsApp text for Food & Drinks Order
  const getOrderWhatsAppMessage = (o: FoodOrder): string => {
    const itemsList = o.items.map(item => `• ${item.quantity}x ${item.name} (${formatRWF(item.price * item.quantity)})`).join('\n');
    return `*🍽️ SKY VIEW RESORT - NEW ORDER & PAYMENT PROOF*

*Order Number:* ${o.orderNumber}
*Customer:* ${o.customerName}
*Phone:* ${o.customerPhone}
*Delivery Location:* ${o.locationNumber}

*📋 ORDER ITEMS:*
${itemsList}
*Total Paid:* ${formatRWF(o.total)}

*💳 PAYMENT PROOF DETAILS:*
*Payment Method:* ${o.paymentMethod || 'MTN Mobile Money'}
*Transaction Ref:* ${o.paymentReference || 'Paid via MoMo'}
*Status:* PAID (Screenshot Attached)
${o.notes ? `*Kitchen Notes:* ${o.notes}\n` : ''}
_📎 Note: I am attaching my payment confirmation screenshot to this WhatsApp chat to start kitchen preparation._`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/70 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        id="cart-drawer-container"
        className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300"
      >
        {/* Drawer Header */}
        <div className="p-5 bg-stone-900 text-white flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-amber-600/30 text-amber-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-lg font-bold">
                {placedOrder
                  ? 'Order Confirmation'
                  : checkoutStep === 'payment'
                  ? 'Pay First & Attach Proof'
                  : 'Your Restaurant Cart'}
              </h3>
              <p className="text-stone-400 text-xs">
                {placedOrder
                  ? `Order #${placedOrder.orderNumber}`
                  : checkoutStep === 'payment'
                  ? `Total to Pay: ${formatRWF(cartSubtotal)}`
                  : `${cart.length} item(s) selected`}
              </p>
            </div>
          </div>

          <button
            id="close-cart-drawer-btn"
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-stone-800 text-stone-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {placedOrder ? (
            /* Order Placed Success View */
            <div className="space-y-6 text-center py-2">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-in zoom-in-50">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <h4 className="font-serif-luxury text-2xl font-bold text-stone-900">
                  Order & Payment Proof Logged!
                </h4>
                <p className="text-stone-600 text-xs">
                  Thank you, <strong>{placedOrder.customerName}</strong>. Your order is registered for <strong>{placedOrder.locationNumber}</strong>.
                </p>
              </div>

              {/* Direct WhatsApp Notice Banner */}
              <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 text-left space-y-2">
                <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                  <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Send to WhatsApp ({whatsapp})</span>
                </div>
                <p className="text-emerald-800 text-xs leading-relaxed">
                  Click the button below to send your order directly to our kitchen WhatsApp. <strong>Please attach your payment screenshot</strong> in the chat to begin cooking immediately!
                </p>
              </div>

              {/* Live Status Progress Bar */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 text-left space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-stone-500 uppercase">Live Kitchen Status</span>
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 text-xs font-bold font-mono">
                    {placedOrder.status}
                  </span>
                </div>

                {/* Stepper */}
                <div className="grid grid-cols-5 gap-1 pt-2">
                  {statusSteps.map((step, idx) => {
                    const currentIdx = getStatusStepIndex(placedOrder.status);
                    const isDone = idx <= currentIdx;
                    return (
                      <div key={step.key} className="text-center space-y-1">
                        <div
                          className={`h-2 rounded-full ${
                            isDone ? 'bg-amber-600' : 'bg-stone-200'
                          }`}
                        />
                        <span className="text-[9px] font-medium text-stone-600 block truncate">
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 text-left space-y-2">
                <div className="flex justify-between text-xs text-stone-500 pb-2 border-b border-stone-200">
                  <span>Customer: <strong>{placedOrder.customerName}</strong></span>
                  <span>Delivery: <strong>{placedOrder.locationNumber}</strong></span>
                </div>

                <div className="space-y-1.5 text-xs">
                  {placedOrder.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-stone-700">
                      <span>{item.quantity}× {item.name}</span>
                      <span className="font-semibold">{formatRWF(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Payment Info */}
                <div className="pt-2 border-t border-stone-200 text-xs flex justify-between text-stone-700">
                  <span>Payment Method: <strong>{placedOrder.paymentMethod}</strong></span>
                  <span className="font-mono text-emerald-800 font-bold">Ref: {placedOrder.paymentReference}</span>
                </div>

                <div className="pt-2 border-t border-stone-200 flex justify-between font-bold text-sm text-stone-900">
                  <span>Total Amount Paid</span>
                  <span className="text-amber-800 font-serif-luxury">{formatRWF(placedOrder.total)}</span>
                </div>
              </div>

              {/* Direct WhatsApp Button */}
              <div className="space-y-2 pt-2">
                <a
                  id="order-confirm-whatsapp-btn"
                  href={getWhatsAppLink(whatsapp, getOrderWhatsAppMessage(placedOrder))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send Order & Payment Proof to WhatsApp</span>
                </a>

                <button
                  id="order-confirm-done-btn"
                  onClick={handleResetAfterOrder}
                  className="w-full py-2.5 rounded-xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  Close & Continue Browsing
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            /* Empty Cart View */
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-stone-100 text-stone-400 flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif-luxury text-lg font-bold text-stone-900">
                  Your cart is empty
                </h4>
                <p className="text-stone-500 text-xs max-w-xs mx-auto">
                  Browse our Rwandan dishes, brochettes, fresh juices, and bar cocktails to start your order.
                </p>
              </div>
              <button
                id="cart-browse-menu-btn"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-xl bg-amber-700 text-white font-semibold text-xs shadow-xs cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : checkoutStep === 'details' ? (
            /* Step 1: Items List & Checkout Form */
            <div className="space-y-6">
              {errorMessage && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 text-red-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Items List */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-stone-500 uppercase tracking-wider">
                  <span>Selected Dishes & Drinks</span>
                  <button
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700 font-semibold text-[11px] cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>

                <div className="space-y-2.5">
                  {cart.map(item => (
                    <div
                      key={item.menuItemId}
                      className="bg-stone-50 rounded-xl p-3 border border-stone-200 flex items-center gap-3"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover bg-stone-200 shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-stone-900 truncate">
                          {item.name}
                        </h4>
                        <span className="text-xs text-amber-800 font-semibold block">
                          {formatRWF(item.price)}
                        </span>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2 bg-white rounded-lg border border-stone-300 p-1">
                        <button
                          onClick={() => updateCartQuantity(item.menuItemId, item.quantity - 1)}
                          className="p-1 text-stone-600 hover:text-amber-800 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-stone-900 w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.menuItemId, item.quantity + 1)}
                          className="p-1 text-stone-600 hover:text-amber-800 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Delete */}
                      <button
                        onClick={() => removeFromCart(item.menuItemId)}
                        className="p-1.5 text-stone-400 hover:text-red-600 transition-colors cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Delivery & Location Form */}
              <form id="cart-order-form" onSubmit={handleProceedToPayment} className="space-y-4 pt-2 border-t border-stone-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  Where should we serve you?
                </h4>

                {/* Delivery Type Selector */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDeliveryType('table');
                      setLocationNumber('Table 1');
                    }}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                      deliveryType === 'table'
                        ? 'bg-amber-100 border-amber-500 text-amber-900 font-bold'
                        : 'bg-stone-50 border-stone-200 text-stone-700'
                    }`}
                  >
                    Restaurant Table
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeliveryType('room');
                      setLocationNumber('Apartment 1');
                    }}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                      deliveryType === 'room'
                        ? 'bg-amber-100 border-amber-500 text-amber-900 font-bold'
                        : 'bg-stone-50 border-stone-200 text-stone-700'
                    }`}
                  >
                    Room / Apartment
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeliveryType('takeaway');
                      setLocationNumber('Takeaway');
                    }}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                      deliveryType === 'takeaway'
                        ? 'bg-amber-100 border-amber-500 text-amber-900 font-bold'
                        : 'bg-stone-50 border-stone-200 text-stone-700'
                    }`}
                  >
                    Takeaway
                  </button>
                </div>

                {/* Specific Location Input */}
                {deliveryType !== 'takeaway' && (
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      {deliveryType === 'table' ? 'Table Number' : 'Room or Apartment Number'} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="cart-location-number"
                      type="text"
                      placeholder={deliveryType === 'table' ? 'e.g. Table 4 or Poolside Cabana 2' : 'e.g. Apartment 1 or Room 101'}
                      value={locationNumber}
                      onChange={e => setLocationNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>
                )}

                {/* Customer Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="cart-customer-name"
                      type="text"
                      placeholder="e.g. Eric"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="cart-customer-phone"
                      type="tel"
                      placeholder="+250 788 000 000"
                      value={customerPhone}
                      onChange={e => setCustomerPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                      required
                    />
                  </div>
                </div>

                {/* Kitchen Special Notes */}
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                    Special Kitchen Notes (e.g. spice level, extra sauce, ice)
                  </label>
                  <textarea
                    id="cart-kitchen-notes"
                    rows={2}
                    placeholder="Tell the chef your dietary preferences..."
                    value={orderNotes}
                    onChange={e => setOrderNotes(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs focus:ring-2 focus:ring-amber-700 outline-hidden resize-none"
                  ></textarea>
                </div>
              </form>
            </div>
          ) : (
            /* Step 2: Pay-First & Upload Screenshot View */
            <form id="cart-payment-form" onSubmit={handleSubmitOrderWithPayment} className="space-y-5">
              {errorMessage && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 text-red-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Order Summary Header */}
              <div className="bg-stone-100 rounded-2xl p-4 flex justify-between items-center border border-stone-200">
                <div>
                  <span className="text-xs text-stone-500 block">Serving to {locationNumber}</span>
                  <span className="font-bold text-stone-900 text-sm">{customerName} ({cart.length} item{cart.length > 1 ? 's' : ''})</span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-amber-800 uppercase font-bold block">Amount to Pay</span>
                  <span className="text-xl font-bold font-serif-luxury text-amber-900">
                    {formatRWF(cartSubtotal)}
                  </span>
                </div>
              </div>

              {/* Pay-First Policy Card */}
              <div className="bg-amber-50/90 border border-amber-300 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wide">
                  <CreditCard className="w-4 h-4 text-amber-700" />
                  <span>Pay Before Dispatch to WhatsApp</span>
                </div>

                <p className="text-xs text-amber-950 leading-relaxed">
                  Please make the payment of <strong>{formatRWF(cartSubtotal)}</strong> via MTN MoMo Pay or Airtel Money before dispatching the order:
                </p>

                {/* MoMo Pay Code Box */}
                <div className="bg-white rounded-xl p-3 border border-amber-300 flex items-center justify-between shadow-xs">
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
                  Payment Method Used <span className="text-red-500">*</span>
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

              {/* Transaction Ref */}
              <div>
                <label className="block text-xs font-bold uppercase text-stone-700 mb-1">
                  Transaction ID / MoMo Reference <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. TXN-839210 or your phone number"
                  value={paymentReference}
                  onChange={e => setPaymentReference(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium focus:ring-2 focus:ring-amber-700 outline-hidden"
                  required
                />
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
                        <span className="text-[11px] text-emerald-700">Ready to forward to kitchen WhatsApp</span>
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
                      Upload payment screenshot / MoMo confirmation
                    </span>
                    <span className="text-[11px] text-stone-500 mt-0.5">
                      MoMo SMS screenshot, bank receipt or transaction slip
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

              {/* WhatsApp Notice */}
              <div className="bg-stone-100 rounded-xl p-3 text-[11px] text-stone-600 leading-relaxed flex items-start gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  After submitting, you will be redirected to WhatsApp (<strong>{whatsapp}</strong>) to send your order items and payment screenshot directly to the kitchen.
                </span>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer / Checkout CTA */}
        {!placedOrder && cart.length > 0 && (
          <div className="p-5 bg-stone-50 border-t border-stone-200 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-stone-600 font-medium">Subtotal</span>
              <span className="font-bold text-stone-900 font-serif-luxury text-base">
                {formatRWF(cartSubtotal)}
              </span>
            </div>

            <div className="flex justify-between items-center text-base pt-1 border-t border-stone-200">
              <span className="font-bold text-stone-900">Total</span>
              <span className="font-serif-luxury text-xl font-bold text-amber-800">
                {formatRWF(cartSubtotal)}
              </span>
            </div>

            {checkoutStep === 'details' ? (
              <button
                id="cart-proceed-pay-btn"
                type="submit"
                form="cart-order-form"
                className="w-full py-3.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Payment ({formatRWF(cartSubtotal)})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('details')}
                  className="py-3 px-3 rounded-xl border border-stone-300 text-stone-700 font-semibold text-xs hover:bg-stone-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  id="cart-submit-order-btn"
                  type="submit"
                  form="cart-payment-form"
                  disabled={isSubmitting}
                  className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-400 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isSubmitting ? 'Submitting...' : 'Submit & WhatsApp'}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
