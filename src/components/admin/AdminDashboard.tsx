import React, { useState, useEffect } from 'react';
import { useResort } from '../../context/ResortContext';
import {
  Booking,
  FoodOrder,
  OrderStatus,
  BookingStatus,
  Apartment,
  Room,
  MenuItem,
  GalleryItem
} from '../../types';
import {
  formatRWF,
  formatDate,
  getWhatsAppLink,
  getPhoneLink
} from '../../utils/formatters';
import { api } from '../../services/api';
import {
  LayoutDashboard,
  CalendarCheck,
  Utensils,
  BedDouble,
  Building,
  Images,
  Settings as SettingsIcon,
  Waves,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  CheckCircle,
  Clock,
  Phone,
  MessageCircle,
  Search,
  Filter,
  Check,
  X,
  RefreshCw,
  Eye,
  Shield,
  FileText,
  DollarSign,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Play,
  Sliders,
  CreditCard
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    settings,
    apartments,
    rooms,
    menuItems,
    facilities,
    gallery,
    bookings,
    orders,
    refreshData,
    adminUser,
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    setShowAdminView
  } = useResort();

  const [adminTab, setAdminTab] = useState<
    'overview' | 'bookings' | 'orders' | 'accommodations' | 'menu' | 'facilities' | 'gallery' | 'cms' | 'settings'
  >('overview');

  // Auth form state
  const [loginEmail, setLoginEmail] = useState('admin@skyviewresort.rw');
  const [loginPassword, setLoginPassword] = useState('skyview2026!');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Filters & Search
  const [bookingFilterStatus, setBookingFilterStatus] = useState<string>('all');
  const [orderFilterStatus, setOrderFilterStatus] = useState<string>('all');
  const [menuSearch, setMenuSearch] = useState<string>('');

  // Editing Modals State
  const [editingMenuItem, setEditingMenuItem] = useState<Partial<MenuItem> | null>(null);
  const [editingRoom, setEditingRoom] = useState<Partial<Room> | null>(null);
  const [editingApartment, setEditingApartment] = useState<Partial<Apartment> | null>(null);
  const [viewProofModalImage, setViewProofModalImage] = useState<{ url: string; title: string } | null>(null);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryCategory, setNewGalleryCategory] = useState<string>('apartments');
  const [newGalleryCaption, setNewGalleryCaption] = useState('');

  // CMS state
  const [cmsHeroTitle, setCmsHeroTitle] = useState(settings?.heroTitle || '');
  const [cmsHeroSubtitle, setCmsHeroSubtitle] = useState(settings?.heroSubtitle || '');
  const [cmsHeroImage, setCmsHeroImage] = useState(settings?.heroImage || '');
  const [cmsHeroImages, setCmsHeroImages] = useState<string[]>(
    settings?.heroImages && settings.heroImages.length > 0
      ? settings.heroImages
      : [settings?.heroImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80']
  );
  const [cmsAutoSlideInterval, setCmsAutoSlideInterval] = useState<number>(settings?.heroAutoSlideInterval || 5);
  const [newHeroImageUrl, setNewHeroImageUrl] = useState('');
  const [cmsPhone, setCmsPhone] = useState(settings?.phone || '');
  const [cmsWhatsApp, setCmsWhatsApp] = useState(settings?.whatsapp || '');
  const [cmsEmail, setCmsEmail] = useState(settings?.email || '');
  const [cmsAddress, setCmsAddress] = useState(settings?.address || '');
  const [cmsLocationArea, setCmsLocationArea] = useState(settings?.locationArea || '');
  // Payment Accounts State
  const [cmsMomoPayCode, setCmsMomoPayCode] = useState(settings?.momoPayCode || '182930');
  const [cmsMomoName, setCmsMomoName] = useState(settings?.momoName || 'SKY VIEW RESORT RWANDA');
  const [cmsMomoPhone, setCmsMomoPhone] = useState(settings?.momoPhone || '+250 788 123 456');
  const [cmsAirtelMoneyCode, setCmsAirtelMoneyCode] = useState(settings?.airtelMoneyCode || '492019');
  const [cmsAirtelMoneyName, setCmsAirtelMoneyName] = useState(settings?.airtelMoneyName || 'SKY VIEW RESORT');
  const [cmsBankName, setCmsBankName] = useState(settings?.bankName || 'Bank of Kigali (BK)');
  const [cmsBankAccountNumber, setCmsBankAccountNumber] = useState(settings?.bankAccountNumber || '00040-00123456-78');
  const [cmsBankAccountName, setCmsBankAccountName] = useState(settings?.bankAccountName || 'SKY VIEW RESORT LTD');
  const [cmsPaymentInstructions, setCmsPaymentInstructions] = useState(
    settings?.paymentInstructions ||
      'Please make your payment via MTN MoMo Pay or Airtel Money, then attach your payment confirmation screenshot on WhatsApp to receive instant confirmation.'
  );
  const [cmsSaveSuccess, setCmsSaveSuccess] = useState(false);

  // Sync settings when fetched or updated
  useEffect(() => {
    if (settings) {
      setCmsHeroTitle(settings.heroTitle || '');
      setCmsHeroSubtitle(settings.heroSubtitle || '');
      setCmsHeroImage(settings.heroImage || '');
      if (settings.heroImages && settings.heroImages.length > 0) {
        setCmsHeroImages(settings.heroImages);
      } else if (settings.heroImage) {
        setCmsHeroImages([settings.heroImage]);
      }
      setCmsAutoSlideInterval(settings.heroAutoSlideInterval || 5);
      setCmsPhone(settings.phone || '');
      setCmsWhatsApp(settings.whatsapp || '');
      setCmsEmail(settings.email || '');
      setCmsAddress(settings.address || '');
      setCmsLocationArea(settings.locationArea || '');
      setCmsMomoPayCode(settings.momoPayCode || '182930');
      setCmsMomoName(settings.momoName || 'SKY VIEW RESORT RWANDA');
      setCmsMomoPhone(settings.momoPhone || '+250 788 123 456');
      setCmsAirtelMoneyCode(settings.airtelMoneyCode || '492019');
      setCmsAirtelMoneyName(settings.airtelMoneyName || 'SKY VIEW RESORT');
      setCmsBankName(settings.bankName || 'Bank of Kigali (BK)');
      setCmsBankAccountNumber(settings.bankAccountNumber || '00040-00123456-78');
      setCmsBankAccountName(settings.bankAccountName || 'SKY VIEW RESORT LTD');
      setCmsPaymentInstructions(
        settings.paymentInstructions ||
          'Please make your payment via MTN MoMo Pay or Airtel Money, then attach your payment confirmation screenshot on WhatsApp to receive instant confirmation.'
      );
    }
  }, [settings]);

  // Facility CMS State
  const [poolHours, setPoolHours] = useState(facilities?.pool.openingHours || '');
  const [poolPricing, setPoolPricing] = useState(facilities?.pool.pricingInfo || '');
  const [saunaHours, setSaunaHours] = useState(facilities?.sauna.openingHours || '');
  const [saunaPricing, setSaunaPricing] = useState(facilities?.sauna.pricingInfo || '');
  const [facilitySaveSuccess, setFacilitySaveSuccess] = useState(false);

  // Reset seed data
  const [isResetting, setIsResetting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);
    const success = await loginAdmin(loginEmail, loginPassword);
    if (!success) {
      setLoginError('Invalid administrator credentials. Use admin@skyviewresort.rw / skyview2026!');
    }
    setIsLoggingIn(false);
  };

  // If not logged in, show clean admin login card
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center p-4 bg-stone-950 text-stone-200">
        <div className="bg-stone-900 w-full max-w-md p-8 rounded-3xl border border-stone-800 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-amber-700 text-white flex items-center justify-center mx-auto shadow-lg">
              <Shield className="w-7 h-7" />
            </div>
            <h2 className="font-serif-luxury text-2xl font-bold text-white">
              Sky View Resort Portal
            </h2>
            <p className="text-xs text-stone-400">
              Management dashboard for owner, reception, and restaurant staff.
            </p>
          </div>

          {loginError && (
            <div className="bg-red-900/40 border border-red-700 text-red-300 p-3 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
              <span>{loginError}</span>
            </div>
          )}

          <div className="bg-stone-800/80 border border-stone-700/70 rounded-xl p-3 text-xs text-stone-300 space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-stone-400">Default Access:</span>
              <button
                type="button"
                onClick={() => {
                  setLoginEmail('admin@skyviewresort.rw');
                  setLoginPassword('skyview2026!');
                  setLoginError(null);
                }}
                className="text-amber-400 hover:underline font-medium text-[11px] cursor-pointer"
              >
                Auto-fill
              </button>
            </div>
            <div className="font-mono text-[11px] text-stone-300 flex flex-col gap-0.5">
              <span>Email: <strong className="text-white">admin@skyviewresort.rw</strong></span>
              <span>Pass: <strong className="text-white">skyview2026!</strong></span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-stone-400 mb-1">
                Admin Email
              </label>
              <input
                id="admin-login-email"
                type="email"
                value={loginEmail}
                onChange={e => setLoginEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-700 bg-stone-800 text-white text-sm focus:ring-2 focus:ring-amber-600 outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-stone-400 mb-1">
                Password
              </label>
              <input
                id="admin-login-password"
                type="password"
                value={loginPassword}
                onChange={e => setLoginPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-700 bg-stone-800 text-white text-sm focus:ring-2 focus:ring-amber-600 outline-hidden"
                required
              />
            </div>

            <button
              id="admin-submit-login-btn"
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-xl bg-amber-700 hover:bg-amber-600 text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
            >
              {isLoggingIn ? 'Authenticating...' : 'Sign In to Management Portal'}
            </button>
          </form>

          <div className="pt-2 text-center">
            <button
              onClick={() => setShowAdminView(false)}
              className="text-xs text-stone-400 hover:text-stone-200 transition-colors"
            >
              ← Back to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quick Stats Calculations
  const totalRevenue = bookings.reduce((sum, b) => b.status !== 'cancelled' ? sum + b.totalPrice : sum, 0) +
    orders.reduce((sum, o) => o.status !== 'CANCELLED' ? sum + o.total : sum, 0);

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const activeOrders = orders.filter(o => o.status !== 'COMPLETED' && o.status !== 'CANCELLED');

  const handleUpdateBookingStatus = async (bookingId: string, status: BookingStatus) => {
    try {
      await api.updateBooking(bookingId, { status });
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to update booking status');
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await api.updateOrderStatus(orderId, status);
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to update order status');
    }
  };

  const handleSaveMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMenuItem) return;

    try {
      if (editingMenuItem.id) {
        await api.updateMenuItem(editingMenuItem.id, editingMenuItem);
      } else {
        await api.createMenuItem(editingMenuItem as any);
      }
      setEditingMenuItem(null);
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to save menu item');
    }
  };

  const handleDeleteMenuItem = async (id: string) => {
    if (!confirm('Are you sure you want to delete this menu item?')) return;
    try {
      await api.deleteMenuItem(id);
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete menu item');
    }
  };

  const handleSaveApartment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApartment || !editingApartment.id) return;
    try {
      await api.updateApartment(editingApartment.id, editingApartment);
      setEditingApartment(null);
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to update apartment');
    }
  };

  const handleSaveRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoom) return;
    try {
      if (editingRoom.id) {
        await api.updateRoom(editingRoom.id, editingRoom);
      } else {
        await api.createRoom(editingRoom as any);
      }
      setEditingRoom(null);
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to save room');
    }
  };

  const handleDeleteRoom = async (id: string) => {
    if (!confirm('Are you sure you want to delete this guest room?')) return;
    try {
      await api.deleteRoom(id);
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete room');
    }
  };

  const handleAddGalleryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryUrl.trim()) return;
    try {
      await api.createGalleryItem({
        imageUrl: newGalleryUrl.trim(),
        title: newGalleryCaption.trim() || 'Resort Photo',
        category: newGalleryCategory as any,
        caption: newGalleryCaption.trim() || 'Sky View Resort Rwanda'
      });
      setNewGalleryUrl('');
      setNewGalleryCaption('');
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to add gallery image');
    }
  };

  const handleDeleteGalleryItem = async (id: string) => {
    if (!confirm('Remove this photo from the gallery?')) return;
    try {
      await api.deleteGalleryItem(id);
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete image');
    }
  };

  const handleAddHeroImage = (imageUrlToAdd?: string) => {
    const targetUrl = (imageUrlToAdd || newHeroImageUrl).trim();
    if (!targetUrl) return;
    if (cmsHeroImages.includes(targetUrl)) {
      alert('This image URL is already included in the carousel.');
      return;
    }
    setCmsHeroImages([...cmsHeroImages, targetUrl]);
    if (!imageUrlToAdd) setNewHeroImageUrl('');
  };

  const handleRemoveHeroImage = (indexToRemove: number) => {
    if (cmsHeroImages.length <= 1) {
      alert('You must keep at least 1 hero image.');
      return;
    }
    setCmsHeroImages(cmsHeroImages.filter((_, idx) => idx !== indexToRemove));
  };

  const handleMoveHeroImage = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= cmsHeroImages.length) return;
    const updated = [...cmsHeroImages];
    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    setCmsHeroImages(updated);
  };

  const handleSaveCMS = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const primaryImage = cmsHeroImages[0] || cmsHeroImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80';
      await api.updateSettings({
        heroTitle: cmsHeroTitle,
        heroSubtitle: cmsHeroSubtitle,
        heroImage: primaryImage,
        heroImages: cmsHeroImages.length > 0 ? cmsHeroImages : [primaryImage],
        heroAutoSlideInterval: Number(cmsAutoSlideInterval) || 5,
        phone: cmsPhone,
        whatsapp: cmsWhatsApp,
        email: cmsEmail,
        address: cmsAddress,
        locationArea: cmsLocationArea,
        momoPayCode: cmsMomoPayCode,
        momoName: cmsMomoName,
        momoPhone: cmsMomoPhone,
        airtelMoneyCode: cmsAirtelMoneyCode,
        airtelMoneyName: cmsAirtelMoneyName,
        bankName: cmsBankName,
        bankAccountNumber: cmsBankAccountNumber,
        bankAccountName: cmsBankAccountName,
        paymentInstructions: cmsPaymentInstructions
      });
      setCmsSaveSuccess(true);
      await refreshData();
      setTimeout(() => setCmsSaveSuccess(false), 2500);
    } catch (err: any) {
      alert(err.message || 'Failed to save settings');
    }
  };

  const handleSaveFacilities = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!facilities) return;
    try {
      await api.updateFacility('pool', {
        openingHours: poolHours,
        pricingInfo: poolPricing
      });
      await api.updateFacility('sauna', {
        openingHours: saunaHours,
        pricingInfo: saunaPricing
      });
      setFacilitySaveSuccess(true);
      await refreshData();
      setTimeout(() => setFacilitySaveSuccess(false), 2000);
    } catch (err: any) {
      alert(err.message || 'Failed to update facility details');
    }
  };

  const handleResetData = async () => {
    if (!confirm('Warning: This will reset all bookings, orders, and content to resort seed defaults. Continue?')) return;
    setIsResetting(true);
    try {
      await api.resetSeedData();
      await refreshData();
      alert('Resort database restored to default seed state!');
    } catch (err: any) {
      alert(err.message || 'Reset failed');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 pb-16">
      {/* Admin Top Bar */}
      <div className="bg-stone-950 border-b border-stone-800 px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-700 flex items-center justify-center text-white shadow-md">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-serif-luxury text-xl font-bold text-white">
              Sky View Resort — Management Portal
            </h1>
            <p className="text-[11px] text-amber-400 font-semibold uppercase tracking-wider">
              Seven to Seven, Rwanda • Logged in as {adminUser?.name} ({adminUser?.role})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => refreshData()}
            className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors flex items-center gap-1.5 text-xs font-semibold"
            title="Refresh live data"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Sync Data</span>
          </button>

          <button
            onClick={() => setShowAdminView(false)}
            className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Eye className="w-4 h-4 text-amber-400" />
            <span>View Public Site</span>
          </button>

          <button
            onClick={logoutAdmin}
            className="px-3.5 py-2 rounded-xl bg-red-950/60 hover:bg-red-900 border border-red-800 text-red-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="bg-stone-950/80 border-b border-stone-800 px-4 sm:px-6 lg:px-8 overflow-x-auto">
        <div className="flex space-x-2 py-2.5 min-w-max text-xs font-semibold">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
            { id: 'bookings', label: `Bookings (${bookings.length})`, icon: CalendarCheck, badge: pendingBookings.length },
            { id: 'orders', label: `Kitchen Orders (${orders.length})`, icon: Utensils, badge: activeOrders.length },
            { id: 'accommodations', label: 'Apartments & Rooms CMS', icon: BedDouble },
            { id: 'menu', label: 'Restaurant & Bar Menu CMS', icon: Utensils },
            { id: 'facilities', label: 'Pool & Sauna CMS', icon: Waves },
            { id: 'gallery', label: 'Photo Gallery CMS', icon: Images },
            { id: 'cms', label: 'Website Content CMS', icon: FileText },
            { id: 'settings', label: 'Resort Settings', icon: SettingsIcon }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = adminTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`admin-tab-${tab.id}`}
                onClick={() => setAdminTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-amber-700 text-white shadow-md'
                    : 'text-stone-400 hover:text-white hover:bg-stone-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge ? (
                  <span className="px-1.5 py-0.2 bg-red-600 text-white rounded-full text-[10px] font-bold">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* 1. DASHBOARD OVERVIEW */}
        {adminTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in">
            {/* Metric Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-stone-800/90 rounded-2xl p-5 border border-stone-700 space-y-2">
                <div className="flex justify-between items-center text-stone-400 text-xs font-bold uppercase">
                  <span>Total Reservations</span>
                  <CalendarCheck className="w-5 h-5 text-amber-500" />
                </div>
                <div className="text-3xl font-bold font-serif-luxury text-white">
                  {bookings.length}
                </div>
                <div className="text-[11px] text-amber-400">
                  {pendingBookings.length} pending confirmation
                </div>
              </div>

              <div className="bg-stone-800/90 rounded-2xl p-5 border border-stone-700 space-y-2">
                <div className="flex justify-between items-center text-stone-400 text-xs font-bold uppercase">
                  <span>Food & Bar Orders</span>
                  <Utensils className="w-5 h-5 text-amber-500" />
                </div>
                <div className="text-3xl font-bold font-serif-luxury text-white">
                  {orders.length}
                </div>
                <div className="text-[11px] text-emerald-400">
                  {activeOrders.length} active in kitchen
                </div>
              </div>

              <div className="bg-stone-800/90 rounded-2xl p-5 border border-stone-700 space-y-2">
                <div className="flex justify-between items-center text-stone-400 text-xs font-bold uppercase">
                  <span>Family Apartments</span>
                  <Building className="w-5 h-5 text-amber-500" />
                </div>
                <div className="text-3xl font-bold font-serif-luxury text-white">
                  {apartments.length} Units
                </div>
                <div className="text-[11px] text-stone-400">
                  {apartments.filter(a => a.isAvailable).length} currently available
                </div>
              </div>

              <div className="bg-stone-800/90 rounded-2xl p-5 border border-stone-700 space-y-2">
                <div className="flex justify-between items-center text-stone-400 text-xs font-bold uppercase">
                  <span>Estimated Volume</span>
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-serif-luxury text-emerald-400">
                  {formatRWF(totalRevenue)}
                </div>
                <div className="text-[11px] text-stone-400">
                  Total booking & food orders
                </div>
              </div>
            </div>

            {/* Quick Action Boards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Pending Bookings */}
              <div className="bg-stone-800/90 rounded-2xl p-6 border border-stone-700 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif-luxury text-lg font-bold text-white flex items-center gap-2">
                    <CalendarCheck className="w-5 h-5 text-amber-500" />
                    <span>Recent Accommodation Bookings</span>
                  </h3>
                  <button
                    onClick={() => setAdminTab('bookings')}
                    className="text-xs text-amber-400 hover:underline"
                  >
                    View All →
                  </button>
                </div>

                <div className="space-y-3">
                  {bookings.slice(0, 4).map(b => (
                    <div
                      key={b.id}
                      className="p-3.5 rounded-xl bg-stone-900 border border-stone-700 flex justify-between items-center text-xs"
                    >
                      <div>
                        <span className="font-bold text-white block">{b.customerName}</span>
                        <span className="text-stone-400 text-[11px]">
                          {b.itemName} • {b.nights} nights ({formatDate(b.checkInDate)})
                        </span>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="font-bold text-amber-400 block">{formatRWF(b.totalPrice)}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-amber-900/60 text-amber-200">
                          {b.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Kitchen Orders */}
              <div className="bg-stone-800/90 rounded-2xl p-6 border border-stone-700 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-serif-luxury text-lg font-bold text-white flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-amber-500" />
                    <span>Live Kitchen & Bar Orders</span>
                  </h3>
                  <button
                    onClick={() => setAdminTab('orders')}
                    className="text-xs text-amber-400 hover:underline"
                  >
                    Manage Orders →
                  </button>
                </div>

                <div className="space-y-3">
                  {activeOrders.slice(0, 4).map(o => (
                    <div
                      key={o.id}
                      className="p-3.5 rounded-xl bg-stone-900 border border-stone-700 flex justify-between items-center text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-amber-400">#{o.orderNumber}</span>
                          <span className="font-semibold text-white">{o.locationNumber}</span>
                        </div>
                        <span className="text-stone-400 text-[11px]">
                          {o.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                        </span>
                      </div>
                      <div className="text-right space-y-1">
                        <span className="font-bold text-white block">{formatRWF(o.total)}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-emerald-900/60 text-emerald-200">
                          {o.status}
                        </span>
                      </div>
                    </div>
                  ))}
                  {activeOrders.length === 0 && (
                    <p className="text-xs text-stone-500 text-center py-4">No active orders right now.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. BOOKINGS MANAGEMENT */}
        {adminTab === 'bookings' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  Accommodation Reservations
                </h3>
                <p className="text-xs text-stone-400">
                  Manage customer reservations for the 2 Family Apartments and Guest Rooms.
                </p>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-stone-400" />
                <select
                  value={bookingFilterStatus}
                  onChange={e => setBookingFilterStatus(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-stone-800 border border-stone-700 text-xs text-white"
                >
                  <option value="all">All Bookings ({bookings.length})</option>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="checked-in">Checked In</option>
                  <option value="checked-out">Checked Out</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="bg-stone-800/90 rounded-2xl border border-stone-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-300">
                  <thead className="bg-stone-900/90 text-[11px] font-bold uppercase text-stone-400 border-b border-stone-700">
                    <tr>
                      <th className="p-4">Ref & Guest</th>
                      <th className="p-4">Accommodation</th>
                      <th className="p-4">Dates & Nights</th>
                      <th className="p-4">Payment & Ref</th>
                      <th className="p-4">Total (RWF)</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-700">
                    {bookings
                      .filter(b => bookingFilterStatus === 'all' || b.status === bookingFilterStatus)
                      .map(booking => (
                        <tr key={booking.id} className="hover:bg-stone-750 transition-colors">
                          <td className="p-4">
                            <span className="font-mono text-amber-400 font-bold block">{booking.bookingReference}</span>
                            <span className="font-semibold text-white text-sm">{booking.customerName}</span>
                            <span className="block text-stone-400">{booking.customerPhone}</span>
                          </td>
                          <td className="p-4">
                            <span className="font-semibold text-white block">{booking.itemName}</span>
                            <span className="text-stone-400">{booking.numGuests} Guests</span>
                          </td>
                          <td className="p-4">
                            <span>{formatDate(booking.checkInDate)} → {formatDate(booking.checkOutDate)}</span>
                            <span className="block text-stone-400">{booking.nights} Night(s)</span>
                          </td>
                          <td className="p-4">
                            <span className="text-[11px] font-semibold text-emerald-400 block">
                              {booking.paymentMethod || 'MTN MoMo Pay'}
                            </span>
                            <span className="font-mono text-[10px] text-stone-300 block">
                              Ref: {booking.paymentReference || 'Paid'}
                            </span>
                            {booking.paymentProofImage ? (
                              <button
                                onClick={() => setViewProofModalImage({ url: booking.paymentProofImage!, title: `Payment Proof — Booking #${booking.bookingReference} (${booking.customerName})` })}
                                className="mt-1 px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-300 text-[10px] font-bold hover:bg-emerald-900 transition-colors cursor-pointer inline-flex items-center gap-1"
                              >
                                <Images className="w-3 h-3" />
                                <span>View Proof Screenshot</span>
                              </button>
                            ) : (
                              <span className="text-[10px] text-stone-500 italic block mt-0.5">Proof on WhatsApp</span>
                            )}
                          </td>
                          <td className="p-4 font-serif-luxury font-bold text-amber-400 text-sm">
                            {formatRWF(booking.totalPrice)}
                          </td>
                          <td className="p-4">
                            <select
                              value={booking.status}
                              onChange={e => handleUpdateBookingStatus(booking.id, e.target.value as BookingStatus)}
                              className="px-2 py-1 rounded bg-stone-900 border border-stone-700 text-xs font-bold uppercase text-amber-300"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="checked-in">Checked In</option>
                              <option value="checked-out">Checked Out</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <a
                              href={getWhatsAppLink(
                                booking.customerPhone,
                                `Hello ${booking.customerName}, this is Sky View Resort regarding your reservation ${booking.bookingReference} for ${booking.itemName}.`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 inline-flex rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-white"
                              title="Message on WhatsApp"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={getPhoneLink(booking.customerPhone)}
                              className="p-1.5 inline-flex rounded-lg bg-stone-700 hover:bg-stone-600 text-white"
                              title="Call Guest"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. RESTAURANT & KITCHEN ORDERS BOARD */}
        {adminTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  Live Kitchen & Bar Dispatch Board
                </h3>
                <p className="text-xs text-stone-400">
                  Update order preparation stages in real-time. Changes instantly reflect on the customer's tracker.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={orderFilterStatus}
                  onChange={e => setOrderFilterStatus(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-stone-800 border border-stone-700 text-xs text-white"
                >
                  <option value="all">All Orders ({orders.length})</option>
                  <option value="NEW">New Orders</option>
                  <option value="ACCEPTED">Accepted</option>
                  <option value="PREPARING">Kitchen Preparing</option>
                  <option value="READY">Ready for Serving</option>
                  <option value="SERVED">Served</option>
                  <option value="COMPLETED">Completed</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Orders Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orders
                .filter(o => orderFilterStatus === 'all' || o.status === orderFilterStatus)
                .map(order => (
                  <div
                    key={order.id}
                    className="bg-stone-800/90 rounded-2xl p-5 border border-stone-700 space-y-4 shadow-md flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Header */}
                      <div className="flex justify-between items-start pb-3 border-b border-stone-700">
                        <div>
                          <span className="font-mono text-xs font-bold text-amber-400">
                            #{order.orderNumber}
                          </span>
                          <h4 className="font-bold text-white text-base">
                            {order.locationNumber}
                          </h4>
                          <span className="text-xs text-stone-400">{order.customerName} ({order.customerPhone})</span>
                        </div>

                        <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase bg-amber-900/60 text-amber-200">
                          {order.status}
                        </span>
                      </div>

                      {/* Items List */}
                      <div className="py-3 space-y-1.5 text-xs text-stone-200">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{item.quantity}× {item.name}</span>
                            <span className="font-mono font-semibold">{formatRWF(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Payment Proof Details */}
                      <div className="bg-stone-900/90 p-2.5 rounded-xl border border-stone-700/80 space-y-1.5 text-xs mb-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] uppercase font-bold text-stone-400">Payment Channel:</span>
                          <span className="font-semibold text-emerald-400 text-[11px]">{order.paymentMethod || 'MTN MoMo Pay'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] uppercase font-bold text-stone-400">Txn Ref:</span>
                          <span className="font-mono text-stone-200 text-[11px] font-bold">{order.paymentReference || 'Direct MoMo'}</span>
                        </div>

                        {order.paymentProofImage ? (
                          <button
                            type="button"
                            onClick={() => setViewProofModalImage({ url: order.paymentProofImage!, title: `Payment Proof — Order #${order.orderNumber} (${order.customerName})` })}
                            className="w-full mt-1.5 py-1 px-2 rounded-lg bg-emerald-950 hover:bg-emerald-900 border border-emerald-700 text-emerald-300 text-[11px] font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Images className="w-3.5 h-3.5 text-emerald-400" />
                            <span>View Attached Screenshot</span>
                          </button>
                        ) : (
                          <span className="text-[10px] text-stone-500 italic block text-center pt-0.5">Payment proof forwarded on WhatsApp</span>
                        )}
                      </div>

                      {order.notes && (
                        <div className="bg-stone-900 p-2.5 rounded-xl text-xs text-amber-300/90 border border-stone-800">
                          <strong>Note:</strong> {order.notes}
                        </div>
                      )}
                    </div>

                    {/* Footer Actions */}
                    <div className="pt-3 border-t border-stone-700 space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-stone-400">Total:</span>
                        <span className="font-serif-luxury font-bold text-amber-400 text-base">
                          {formatRWF(order.total)}
                        </span>
                      </div>

                      {/* Status Stepper Actions */}
                      <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                        <select
                          value={order.status}
                          onChange={e => handleUpdateOrderStatus(order.id, e.target.value as OrderStatus)}
                          className="w-full px-2.5 py-2 rounded-xl bg-stone-900 border border-stone-700 text-xs font-bold text-amber-400"
                        >
                          <option value="NEW">1. NEW</option>
                          <option value="ACCEPTED">2. ACCEPTED</option>
                          <option value="PREPARING">3. PREPARING</option>
                          <option value="READY">4. READY</option>
                          <option value="SERVED">5. SERVED</option>
                          <option value="COMPLETED">6. COMPLETED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>

                        <a
                          href={getWhatsAppLink(
                            order.customerPhone,
                            `Hello ${order.customerName}, your Sky View Resort order #${order.orderNumber} for ${order.locationNumber} is currently: ${order.status}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-2 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 text-white flex items-center justify-center gap-1 text-xs"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* 4. ACCOMMODATION CMS (Apartments & Guest Rooms) */}
        {adminTab === 'accommodations' && (
          <div className="space-y-8 animate-in fade-in">
            {/* Top Info */}
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  Accommodation Content Management
                </h3>
                <p className="text-xs text-stone-400">
                  Update rates, availability, photos, and descriptions for the 2 Family Apartments and Guest Rooms.
                </p>
              </div>

              <button
                onClick={() =>
                  setEditingRoom({
                    roomNumber: String(rooms.length + 101),
                    name: 'New Deluxe Room',
                    type: 'Deluxe',
                    capacity: 2,
                    pricePerNight: 55000,
                    currency: 'RWF',
                    bedType: '1 Queen Bed',
                    sizeSqM: 30,
                    description: 'Cozy guest room with modern amenities in Seven to Seven, Rwanda.',
                    amenities: ['Free WiFi', 'Flat TV', 'Hot Shower', 'Breakfast'],
                    images: ['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'],
                    isAvailable: true
                  })
                }
                className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Guest Room</span>
              </button>
            </div>

            {/* Section 1: The 2 Family Apartments */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                The 2 Exclusive Family Apartments
              </h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {apartments.map(apt => (
                  <div key={apt.id} className="bg-stone-800/90 rounded-2xl p-5 border border-stone-700 space-y-4">
                    <div className="flex gap-4">
                      <img src={apt.images[0]} alt={apt.name} className="w-24 h-24 rounded-xl object-cover" />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h5 className="font-bold text-white text-base">{apt.name}</h5>
                          <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-amber-900/60 text-amber-300">
                            {apt.unitNumber}
                          </span>
                        </div>
                        <p className="text-amber-400 font-serif-luxury font-bold text-sm mt-1">
                          {formatRWF(apt.pricePerNight)} / night
                        </p>
                        <p className="text-stone-400 text-xs mt-1 line-clamp-2">{apt.description}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-stone-700 text-xs">
                      <span className="text-stone-400">
                        Status: <strong className={apt.isAvailable ? 'text-emerald-400' : 'text-red-400'}>{apt.isAvailable ? 'Available' : 'Occupied'}</strong>
                      </span>
                      <button
                        onClick={() => setEditingApartment(apt)}
                        className="px-3 py-1.5 rounded-lg bg-stone-700 hover:bg-stone-600 text-white text-xs flex items-center gap-1.5"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit Apartment</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 2: Guest Rooms */}
            <div className="space-y-4 pt-4 border-t border-stone-800">
              <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                Guest Rooms for Short Stays ({rooms.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {rooms.map(room => (
                  <div key={room.id} className="bg-stone-800/90 rounded-2xl p-4 border border-stone-700 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] text-amber-400 uppercase font-bold block">
                          Room {room.roomNumber} • {room.type}
                        </span>
                        <h5 className="font-bold text-white text-sm">{room.name}</h5>
                      </div>
                      <span className="font-bold text-amber-300 text-xs">{formatRWF(room.pricePerNight)}</span>
                    </div>

                    <p className="text-stone-400 text-xs line-clamp-2">{room.description}</p>

                    <div className="flex justify-between items-center pt-2 border-t border-stone-700">
                      <button
                        onClick={() => setEditingRoom(room)}
                        className="px-2.5 py-1 rounded bg-stone-700 hover:bg-stone-600 text-white text-xs flex items-center gap-1"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => handleDeleteRoom(room.id)}
                        className="p-1 text-red-400 hover:text-red-300"
                        title="Delete Room"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. RESTAURANT & BAR MENU CMS */}
        {adminTab === 'menu' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white">
                  Restaurant & Bar Menu CMS
                </h3>
                <p className="text-xs text-stone-400">
                  Add dishes, edit brochette prices, change cocktail descriptions, or toggle out-of-stock items.
                </p>
              </div>

              <button
                onClick={() =>
                  setEditingMenuItem({
                    name: 'New Rwandan Special',
                    category: 'rwandan_specialties',
                    section: 'food',
                    price: 8000,
                    currency: 'RWF',
                    description: 'Delicious freshly prepared dish at Sky View Resort.',
                    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
                    isAvailable: true,
                    isFeatured: false,
                    preparationTimeMinutes: 20
                  })
                }
                className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Food / Drink Item</span>
              </button>
            </div>

            {/* Menu Items Table / Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.map(item => (
                <div
                  key={item.id}
                  className={`bg-stone-800/90 rounded-2xl p-4 border border-stone-700 flex flex-col justify-between space-y-3 ${
                    !item.isAvailable ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex gap-3">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover bg-stone-900" />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-amber-400 uppercase font-bold block">{item.category}</span>
                      <h5 className="font-bold text-white text-sm truncate">{item.name}</h5>
                      <span className="text-amber-300 font-serif-luxury font-bold text-xs">
                        {formatRWF(item.price)}
                      </span>
                    </div>
                  </div>

                  <p className="text-stone-400 text-xs line-clamp-2">{item.description}</p>

                  <div className="flex justify-between items-center pt-2 border-t border-stone-700 text-xs">
                    <button
                      onClick={async () => {
                        await api.updateMenuItem(item.id, { isAvailable: !item.isAvailable });
                        await refreshData();
                      }}
                      className={`px-2 py-1 rounded text-[11px] font-bold uppercase cursor-pointer ${
                        item.isAvailable
                          ? 'bg-emerald-900/60 text-emerald-300'
                          : 'bg-red-900/60 text-red-300'
                      }`}
                    >
                      {item.isAvailable ? 'In Stock' : 'Sold Out'}
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingMenuItem(item)}
                        className="px-2.5 py-1 rounded bg-stone-700 hover:bg-stone-600 text-white text-xs flex items-center gap-1"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteMenuItem(item.id)}
                        className="p-1 text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. FACILITIES CMS (Pool & Sauna) */}
        {adminTab === 'facilities' && facilities && (
          <div className="space-y-6 animate-in fade-in max-w-3xl">
            <div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white">
                Swimming Pool & Sauna Settings
              </h3>
              <p className="text-xs text-stone-400">
                Update opening hours, day pass pricing, and leisure descriptions.
              </p>
            </div>

            {facilitySaveSuccess && (
              <div className="bg-emerald-900/40 border border-emerald-700 text-emerald-300 p-3 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>Facility details updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleSaveFacilities} className="space-y-6 bg-stone-800/90 rounded-2xl p-6 border border-stone-700">
              <div className="space-y-4">
                <h4 className="font-bold text-amber-400 text-sm uppercase">1. Swimming Pool Settings</h4>
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Pool Opening Hours</label>
                  <input
                    type="text"
                    value={poolHours}
                    onChange={e => setPoolHours(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Pool Pricing / Access Info</label>
                  <input
                    type="text"
                    value={poolPricing}
                    onChange={e => setPoolPricing(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-stone-700">
                <h4 className="font-bold text-amber-400 text-sm uppercase">2. Sauna & Steam Settings</h4>
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Sauna Opening Hours</label>
                  <input
                    type="text"
                    value={saunaHours}
                    onChange={e => setSaunaHours(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Sauna Pricing Info</label>
                  <input
                    type="text"
                    value={saunaPricing}
                    onChange={e => setSaunaPricing(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold shadow-md cursor-pointer"
              >
                Save Facility Settings
              </button>
            </form>
          </div>
        )}

        {/* 7. GALLERY CMS */}
        {adminTab === 'gallery' && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white">
                Photo Gallery Management
              </h3>
              <p className="text-xs text-stone-400">
                Add new high-resolution photo URLs or remove outdated images.
              </p>
            </div>

            {/* Add Image Form */}
            <form onSubmit={handleAddGalleryItem} className="bg-stone-800/90 p-5 rounded-2xl border border-stone-700 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase text-stone-300 mb-1">Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={newGalleryUrl}
                  onChange={e => setNewGalleryUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-700 text-xs text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-300 mb-1">Category</label>
                <select
                  value={newGalleryCategory}
                  onChange={e => setNewGalleryCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-700 text-xs text-white"
                >
                  <option value="apartments">Family Apartments</option>
                  <option value="rooms">Guest Rooms</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="bar">Bar</option>
                  <option value="pool">Swimming Pool</option>
                  <option value="sauna">Sauna</option>
                  <option value="resort">Resort Grounds</option>
                </select>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold flex items-center justify-center gap-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Photo</span>
                </button>
              </div>
            </form>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {gallery.map(img => (
                <div key={img.id} className="relative group rounded-xl overflow-hidden border border-stone-700 bg-stone-900 h-32">
                  <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-stone-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => handleDeleteGalleryItem(img.id)}
                      className="p-2 rounded-full bg-red-600 text-white hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. WEBSITE CONTENT CMS */}
        {adminTab === 'cms' && (
          <div className="space-y-6 animate-in fade-in max-w-4xl">
            <div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white">
                Website Content CMS & Hero Slideshow
              </h3>
              <p className="text-xs text-stone-400">
                Manage hero title, auto-sliding hero background images, contact channels, and resort information.
              </p>
            </div>

            {cmsSaveSuccess && (
              <div className="bg-emerald-900/40 border border-emerald-700 text-emerald-300 p-3.5 rounded-xl text-xs flex items-center gap-2 shadow-lg animate-in fade-in">
                <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Website content & hero carousel updated successfully!</span>
              </div>
            )}

            <form onSubmit={handleSaveCMS} className="space-y-6">
              {/* Card 1: Text Content */}
              <div className="bg-stone-800/90 rounded-2xl p-6 border border-stone-700 space-y-4">
                <h4 className="font-serif-luxury text-lg font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>Homepage Headlines</span>
                </h4>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-300 mb-1">
                    Homepage Headline
                  </label>
                  <input
                    type="text"
                    value={cmsHeroTitle}
                    onChange={e => setCmsHeroTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-hidden"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-300 mb-1">
                    Hero Subtitle / Description
                  </label>
                  <textarea
                    rows={3}
                    value={cmsHeroSubtitle}
                    onChange={e => setCmsHeroSubtitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-xs resize-none focus:ring-2 focus:ring-amber-500 outline-hidden"
                    required
                  ></textarea>
                </div>
              </div>

              {/* Card 2: Hero Section Auto-Slide Carousel Manager */}
              <div className="bg-stone-800/90 rounded-2xl p-6 border border-stone-700 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-stone-700">
                  <div>
                    <h4 className="font-serif-luxury text-lg font-bold text-white flex items-center gap-2">
                      <Images className="w-4 h-4 text-amber-400" />
                      <span>Hero Section Image Carousel</span>
                    </h4>
                    <p className="text-xs text-stone-400 mt-0.5">
                      Configure 3 or more high-resolution images to automatically crossfade on the homepage hero.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-semibold">
                      {cmsHeroImages.length} Slide {cmsHeroImages.length === 1 ? 'Image' : 'Images'} Active
                    </span>
                  </div>
                </div>

                {/* Auto-Slide Speed Setting */}
                <div className="bg-stone-900/80 rounded-xl p-4 border border-stone-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-white">Auto-Slide Transition Interval</div>
                      <div className="text-[11px] text-stone-400">Duration each photo stays on screen before crossfading</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[3, 5, 7, 10].map(seconds => (
                      <button
                        key={seconds}
                        type="button"
                        onClick={() => setCmsAutoSlideInterval(seconds)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          cmsAutoSlideInterval === seconds
                            ? 'bg-amber-600 text-white shadow-sm'
                            : 'bg-stone-800 text-stone-300 hover:bg-stone-700 hover:text-white'
                        }`}
                      >
                        {seconds}s
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Hero Slide Images List */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold uppercase text-stone-300">
                    Active Slide Images (Drag or Reorder)
                  </label>

                  <div className="grid grid-cols-1 gap-3">
                    {cmsHeroImages.map((url, idx) => (
                      <div
                        key={idx}
                        className="bg-stone-900 rounded-xl p-3 border border-stone-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          {/* Slide Order Badge */}
                          <div className="w-7 h-7 rounded-lg bg-stone-800 border border-stone-700 text-amber-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                            0{idx + 1}
                          </div>

                          {/* Thumbnail */}
                          <div className="w-20 h-14 rounded-lg overflow-hidden border border-stone-700 shrink-0 bg-stone-950">
                            <img
                              src={url}
                              alt={`Hero Slide ${idx + 1}`}
                              className="w-full h-full object-cover"
                              onError={(e: any) => {
                                e.target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80';
                              }}
                            />
                          </div>

                          {/* URL text */}
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold text-stone-200 truncate max-w-xs sm:max-w-md">
                              {idx === 0 ? 'Primary Default Hero Slide' : `Slide Photo #${idx + 1}`}
                            </div>
                            <div className="text-[11px] text-stone-400 truncate max-w-xs sm:max-w-md font-mono">
                              {url}
                            </div>
                          </div>
                        </div>

                        {/* Action buttons (Move Up, Move Down, Remove) */}
                        <div className="flex items-center gap-1.5 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => handleMoveHeroImage(idx, 'up')}
                            disabled={idx === 0}
                            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                            title="Move Slide Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveHeroImage(idx, 'down')}
                            disabled={idx === cmsHeroImages.length - 1}
                            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                            title="Move Slide Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveHeroImage(idx)}
                            disabled={cmsHeroImages.length <= 1}
                            className="p-1.5 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 hover:text-red-100 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer border border-red-800/40"
                            title="Remove Slide"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add New Slide Image URL Form */}
                <div className="pt-3 border-t border-stone-700/80 space-y-2">
                  <label className="block text-xs font-bold uppercase text-stone-300">
                    Add New Hero Slide Image URL
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="url"
                      placeholder="https://images.unsplash.com/... or direct image link"
                      value={newHeroImageUrl}
                      onChange={e => setNewHeroImageUrl(e.target.value)}
                      className="flex-1 px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-700 text-white text-xs placeholder-stone-500 focus:ring-2 focus:ring-amber-500 outline-hidden"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddHeroImage()}
                      disabled={!newHeroImageUrl.trim()}
                      className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Slide</span>
                    </button>
                  </div>
                </div>

                {/* Quick Add Curated Resort Preset Photos */}
                <div className="pt-3 border-t border-stone-700/80 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-stone-400 font-medium">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Quick Add Curated Resort High-Resolution Photos:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      {
                        name: 'Hillside Panoramic Estate',
                        url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1920&q=80'
                      },
                      {
                        name: 'Penthouse Apartment Balcony',
                        url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1920&q=80'
                      },
                      {
                        name: 'Swimming Pool & Sunbeds',
                        url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80'
                      },
                      {
                        name: 'Sunset Rwandan Dining & Wine',
                        url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80'
                      },
                      {
                        name: 'Cozy Executive Guest Room',
                        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1920&q=80'
                      },
                      {
                        name: 'Modern Luxury Salon & Kitchen',
                        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80'
                      }
                    ].map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAddHeroImage(preset.url)}
                        className="px-2.5 py-1.5 rounded-lg bg-stone-900 hover:bg-amber-950/60 border border-stone-700 hover:border-amber-700/60 text-stone-300 hover:text-amber-200 text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3 h-3 text-amber-400" />
                        <span>{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card 3: Contact & Resort Location */}
              <div className="bg-stone-800/90 rounded-2xl p-6 border border-stone-700 space-y-4">
                <h4 className="font-serif-luxury text-lg font-bold text-white flex items-center gap-2">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Contact Channels & Location Details</span>
                </h4>
                <p className="text-xs text-stone-400">
                  Update the phone number for calling/texting, WhatsApp number for receiving direct orders & booking payment confirmations, and physical resort address.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-300 mb-1">
                      Phone Number (Calls & Texting)
                    </label>
                    <input
                      type="text"
                      value={cmsPhone}
                      onChange={e => setCmsPhone(e.target.value)}
                      placeholder="+250 788 123 456"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-300 mb-1">
                      WhatsApp Number (Orders & Bookings Destination)
                    </label>
                    <input
                      type="text"
                      value={cmsWhatsApp}
                      onChange={e => setCmsWhatsApp(e.target.value)}
                      placeholder="+250 788 123 456"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-hidden"
                    />
                    <span className="text-[11px] text-emerald-400 mt-1 block">
                      All website orders & reservations are dispatched directly to this WhatsApp number.
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-300 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={cmsEmail}
                      onChange={e => setCmsEmail(e.target.value)}
                      placeholder="info@skyviewresort.rw"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-stone-300 mb-1">
                      Location Area Tagline
                    </label>
                    <input
                      type="text"
                      value={cmsLocationArea}
                      onChange={e => setCmsLocationArea(e.target.value)}
                      placeholder="Seven to Seven area, Rwanda"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-stone-300 mb-1">
                    Resort Physical Address / Road Details
                  </label>
                  <input
                    type="text"
                    value={cmsAddress}
                    onChange={e => setCmsAddress(e.target.value)}
                    placeholder="Seven to Seven Hillside Road, Rwanda"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-sm focus:ring-2 focus:ring-amber-500 outline-hidden"
                  />
                </div>
              </div>

              {/* Card 4: Mobile Money & Bank Payment Accounts */}
              <div className="bg-stone-800/90 rounded-2xl p-6 border border-stone-700 space-y-5">
                <div className="pb-3 border-b border-stone-700">
                  <h4 className="font-serif-luxury text-lg font-bold text-white flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-amber-400" />
                    <span>Payment Methods (MTN MoMo, Airtel Money & Bank)</span>
                  </h4>
                  <p className="text-xs text-stone-400 mt-1">
                    Guests and diners are required to pay to these accounts before sending their order/booking to WhatsApp with payment screenshot proof.
                  </p>
                </div>

                {/* MTN Mobile Money */}
                <div className="bg-stone-900/80 rounded-xl p-4 border border-stone-700/80 space-y-3">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wide">
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                    <span>MTN Mobile Money / MoMo Pay</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-300 mb-1 uppercase">
                        MoMo Pay Merchant Code
                      </label>
                      <input
                        type="text"
                        value={cmsMomoPayCode}
                        onChange={e => setCmsMomoPayCode(e.target.value)}
                        placeholder="e.g. 182930"
                        className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white text-xs font-mono font-bold focus:ring-2 focus:ring-amber-500 outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-300 mb-1 uppercase">
                        Registered Name on MoMo
                      </label>
                      <input
                        type="text"
                        value={cmsMomoName}
                        onChange={e => setCmsMomoName(e.target.value)}
                        placeholder="e.g. SKY VIEW RESORT RWANDA"
                        className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white text-xs focus:ring-2 focus:ring-amber-500 outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-300 mb-1 uppercase">
                        MoMo Phone Number
                      </label>
                      <input
                        type="text"
                        value={cmsMomoPhone}
                        onChange={e => setCmsMomoPhone(e.target.value)}
                        placeholder="+250 788 123 456"
                        className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white text-xs focus:ring-2 focus:ring-amber-500 outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Airtel Money */}
                <div className="bg-stone-900/80 rounded-xl p-4 border border-stone-700/80 space-y-3">
                  <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wide">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                    <span>Airtel Money Rwanda</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-300 mb-1 uppercase">
                        Airtel Merchant Code / Phone
                      </label>
                      <input
                        type="text"
                        value={cmsAirtelMoneyCode}
                        onChange={e => setCmsAirtelMoneyCode(e.target.value)}
                        placeholder="e.g. 492019"
                        className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white text-xs font-mono font-bold focus:ring-2 focus:ring-amber-500 outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-300 mb-1 uppercase">
                        Registered Name on Airtel
                      </label>
                      <input
                        type="text"
                        value={cmsAirtelMoneyName}
                        onChange={e => setCmsAirtelMoneyName(e.target.value)}
                        placeholder="e.g. SKY VIEW RESORT"
                        className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white text-xs focus:ring-2 focus:ring-amber-500 outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Bank Account */}
                <div className="bg-stone-900/80 rounded-xl p-4 border border-stone-700/80 space-y-3">
                  <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wide">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>
                    <span>Bank Transfer (Bank of Kigali / BK, etc.)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-stone-300 mb-1 uppercase">
                        Bank Name
                      </label>
                      <input
                        type="text"
                        value={cmsBankName}
                        onChange={e => setCmsBankName(e.target.value)}
                        placeholder="e.g. Bank of Kigali (BK)"
                        className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white text-xs focus:ring-2 focus:ring-amber-500 outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-300 mb-1 uppercase">
                        Bank Account Number
                      </label>
                      <input
                        type="text"
                        value={cmsBankAccountNumber}
                        onChange={e => setCmsBankAccountNumber(e.target.value)}
                        placeholder="e.g. 00040-00123456-78"
                        className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white text-xs font-mono focus:ring-2 focus:ring-amber-500 outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-stone-300 mb-1 uppercase">
                        Account Holder Name
                      </label>
                      <input
                        type="text"
                        value={cmsBankAccountName}
                        onChange={e => setCmsBankAccountName(e.target.value)}
                        placeholder="e.g. SKY VIEW RESORT LTD"
                        className="w-full px-3 py-2 rounded-lg bg-stone-800 border border-stone-700 text-white text-xs focus:ring-2 focus:ring-amber-500 outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Customer Payment Instructions */}
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-300 mb-1">
                    Customer Payment Instructions & WhatsApp Notice
                  </label>
                  <textarea
                    rows={2}
                    value={cmsPaymentInstructions}
                    onChange={e => setCmsPaymentInstructions(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-900 border border-stone-700 text-white text-xs focus:ring-2 focus:ring-amber-500 outline-hidden resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex items-center gap-3">
                <button
                  id="admin-save-cms-btn"
                  type="submit"
                  className="px-6 py-3.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-sm font-semibold shadow-lg hover:shadow-amber-600/30 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Save & Publish Website Content</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 9. SETTINGS & SYSTEM BACKUP */}
        {adminTab === 'settings' && (
          <div className="space-y-6 animate-in fade-in max-w-2xl">
            <div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white">
                Resort System Settings
              </h3>
              <p className="text-xs text-stone-400">
                System health, database persistence, and factory reset utilities.
              </p>
            </div>

            <div className="bg-stone-800/90 rounded-2xl p-6 border border-stone-700 space-y-4">
              <h4 className="font-bold text-white text-sm">Database & Persistence</h4>
              <p className="text-xs text-stone-300">
                All bookings, kitchen orders, reviews, and CMS modifications are persisted directly to the JSON database on the server at <code className="text-amber-400">/data/db.json</code>.
              </p>

              <div className="pt-4 border-t border-stone-700">
                <h5 className="font-bold text-red-400 text-xs uppercase mb-1">Restore Default Demo Data</h5>
                <p className="text-xs text-stone-400 mb-3">
                  Restores the 2 Family Apartments, standard Rwandan menu items, and seed bookings back to default.
                </p>
                <button
                  onClick={handleResetData}
                  disabled={isResetting}
                  className="px-4 py-2.5 rounded-xl bg-red-900 hover:bg-red-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isResetting ? 'Resetting...' : 'Restore Factory Seed Data'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* EDIT MENU ITEM MODAL */}
      {editingMenuItem && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-stone-900 w-full max-w-lg rounded-3xl p-6 border border-stone-700 shadow-2xl relative">
            <button
              onClick={() => setEditingMenuItem(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif-luxury text-xl font-bold text-white mb-4">
              {editingMenuItem.id ? 'Edit Menu Dish / Drink' : 'Add New Menu Item'}
            </h3>

            <form onSubmit={handleSaveMenuItem} className="space-y-3">
              <div>
                <label className="block text-xs text-stone-300 mb-1">Item Name</label>
                <input
                  type="text"
                  value={editingMenuItem.name || ''}
                  onChange={e => setEditingMenuItem({ ...editingMenuItem, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Price (RWF)</label>
                  <input
                    type="number"
                    value={editingMenuItem.price || 0}
                    onChange={e => setEditingMenuItem({ ...editingMenuItem, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-300 mb-1">Section</label>
                  <select
                    value={editingMenuItem.section || 'food'}
                    onChange={e => setEditingMenuItem({ ...editingMenuItem, section: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                  >
                    <option value="food">Food</option>
                    <option value="drinks">Drinks / Bar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Category</label>
                <select
                  value={editingMenuItem.category || 'rwandan_specialties'}
                  onChange={e => setEditingMenuItem({ ...editingMenuItem, category: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                >
                  <option value="rwandan_specialties">Rwandan Specialties</option>
                  <option value="breakfast">Breakfast</option>
                  <option value="lunch">Lunch</option>
                  <option value="dinner">Dinner</option>
                  <option value="grill_bbq">Grill & BBQ</option>
                  <option value="snacks">Snacks</option>
                  <option value="desserts">Desserts</option>
                  <option value="beer">Beers</option>
                  <option value="cocktails">Cocktails</option>
                  <option value="wine">Wines</option>
                  <option value="juices">Fresh Juices</option>
                  <option value="coffee_tea">Rwandan Coffee & Tea</option>
                  <option value="water">Water & Soft Drinks</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Photo Image URL</label>
                <input
                  type="url"
                  value={editingMenuItem.image || ''}
                  onChange={e => setEditingMenuItem({ ...editingMenuItem, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editingMenuItem.description || ''}
                  onChange={e => setEditingMenuItem({ ...editingMenuItem, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs resize-none"
                ></textarea>
              </div>

              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs text-stone-300">
                  <input
                    type="checkbox"
                    checked={editingMenuItem.isAvailable ?? true}
                    onChange={e => setEditingMenuItem({ ...editingMenuItem, isAvailable: e.target.checked })}
                  />
                  <span>In Stock</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-stone-300">
                  <input
                    type="checkbox"
                    checked={editingMenuItem.isFeatured ?? false}
                    onChange={e => setEditingMenuItem({ ...editingMenuItem, isFeatured: e.target.checked })}
                  />
                  <span>Popular / Featured</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold mt-3"
              >
                Save Menu Item
              </button>
            </form>
          </div>
        </div>
      )}

      {/* EDIT APARTMENT MODAL */}
      {editingApartment && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-stone-900 w-full max-w-lg rounded-3xl p-6 border border-stone-700 shadow-2xl relative">
            <button
              onClick={() => setEditingApartment(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif-luxury text-xl font-bold text-white mb-4">
              Edit {editingApartment.unitNumber || editingApartment.name}
            </h3>

            <form onSubmit={handleSaveApartment} className="space-y-3">
              <div>
                <label className="block text-xs text-stone-300 mb-1">Apartment Name</label>
                <input
                  type="text"
                  value={editingApartment.name || ''}
                  onChange={e => setEditingApartment({ ...editingApartment, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Price / Night (RWF)</label>
                  <input
                    type="number"
                    value={editingApartment.pricePerNight || 0}
                    onChange={e => setEditingApartment({ ...editingApartment, pricePerNight: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-300 mb-1">Max Guests</label>
                  <input
                    type="number"
                    value={editingApartment.capacity || 6}
                    onChange={e => setEditingApartment({ ...editingApartment, capacity: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingApartment.description || ''}
                  onChange={e => setEditingApartment({ ...editingApartment, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs resize-none"
                ></textarea>
              </div>

              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs text-stone-300">
                  <input
                    type="checkbox"
                    checked={editingApartment.isAvailable ?? true}
                    onChange={e => setEditingApartment({ ...editingApartment, isAvailable: e.target.checked })}
                  />
                  <span>Is Available</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold mt-3"
              >
                Save Apartment
              </button>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ROOM MODAL */}
      {editingRoom && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-stone-900 w-full max-w-lg rounded-3xl p-6 border border-stone-700 shadow-2xl relative">
            <button
              onClick={() => setEditingRoom(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif-luxury text-xl font-bold text-white mb-4">
              {editingRoom.id ? 'Edit Guest Room' : 'Add Guest Room'}
            </h3>

            <form onSubmit={handleSaveRoom} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Room Number</label>
                  <input
                    type="text"
                    value={editingRoom.roomNumber || ''}
                    onChange={e => setEditingRoom({ ...editingRoom, roomNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-300 mb-1">Room Type</label>
                  <select
                    value={editingRoom.type || 'Deluxe'}
                    onChange={e => setEditingRoom({ ...editingRoom, type: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                  >
                    <option value="Executive">Executive</option>
                    <option value="Deluxe">Deluxe</option>
                    <option value="Suite">Suite</option>
                    <option value="Standard">Standard</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Room Name</label>
                <input
                  type="text"
                  value={editingRoom.name || ''}
                  onChange={e => setEditingRoom({ ...editingRoom, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Price / Night (RWF)</label>
                  <input
                    type="number"
                    value={editingRoom.pricePerNight || 0}
                    onChange={e => setEditingRoom({ ...editingRoom, pricePerNight: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-300 mb-1">Bed Type</label>
                  <input
                    type="text"
                    value={editingRoom.bedType || '1 Queen Bed'}
                    onChange={e => setEditingRoom({ ...editingRoom, bedType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-stone-300 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editingRoom.description || ''}
                  onChange={e => setEditingRoom({ ...editingRoom, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-800 border border-stone-700 text-white text-xs resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold mt-3"
              >
                Save Guest Room
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Payment Proof Screenshot Modal Viewer */}
      {viewProofModalImage && (
        <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-stone-900 border border-stone-700 rounded-3xl p-5 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-stone-800">
              <div className="flex items-center gap-2">
                <Images className="w-4 h-4 text-emerald-400" />
                <h4 className="text-sm font-bold text-white truncate max-w-xs">{viewProofModalImage.title}</h4>
              </div>
              <button
                onClick={() => setViewProofModalImage(null)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-black/50 border border-stone-800 flex items-center justify-center max-h-[70vh]">
              <img
                src={viewProofModalImage.url}
                alt="Uploaded Payment Proof Screenshot"
                className="max-h-[65vh] w-auto object-contain rounded-xl"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <a
                href={viewProofModalImage.url}
                download="payment-proof.png"
                className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white text-xs font-semibold"
              >
                Download Image
              </a>
              <button
                onClick={() => setViewProofModalImage(null)}
                className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 text-white text-xs font-semibold cursor-pointer"
              >
                Close Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
