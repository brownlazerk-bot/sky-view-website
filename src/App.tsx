import React from 'react';
import { ResortProvider, useResort } from './context/ResortContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ApartmentsSection } from './components/ApartmentsSection';
import { RoomsSection } from './components/RoomsSection';
import { RestaurantSection } from './components/RestaurantSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { GallerySection } from './components/GallerySection';
import { AboutLocationSection } from './components/AboutLocationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { BookingModal } from './components/BookingModal';
import { CartDrawer } from './components/CartDrawer';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Loader2 } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { loading, error, showAdminView, refreshData } = useResort();

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center text-white space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-700 flex items-center justify-center shadow-lg animate-pulse">
          <Loader2 className="w-6 h-6 animate-spin text-amber-300" />
        </div>
        <div className="text-center space-y-1">
          <h2 className="font-serif-luxury text-2xl font-bold">Sky View Resort</h2>
          <p className="text-xs text-stone-400">Loading resort experience in Seven to Seven, Rwanda...</p>
        </div>
      </div>
    );
  }

  if (showAdminView) {
    return (
      <div className="min-h-screen bg-stone-900">
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 font-sans selection:bg-amber-200 selection:text-amber-900">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Public Website Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Exclusive 2 Family Apartments */}
        <ApartmentsSection />

        {/* 3. Guest Rooms for Short Stays */}
        <RoomsSection />

        {/* 4. Restaurant & Bar (Food & Drink Ordering) */}
        <RestaurantSection />

        {/* 5. Swimming Pool & Finnish Sauna */}
        <FacilitiesSection />

        {/* 6. Photo Gallery */}
        <GallerySection />

        {/* 7. About Us & Seven to Seven Rwanda Location */}
        <AboutLocationSection />

        {/* 8. Verified Guest Testimonials */}
        <ReviewsSection />

        {/* 9. Direct Contact & Inquiries */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile Bottom Navigation: Home | Menu | Book | WhatsApp | Call */}
      <MobileBottomNav />

      {/* Global Modals & Drawers */}
      <BookingModal />
      <CartDrawer />
    </div>
  );
};

export function App() {
  return (
    <ResortProvider>
      <MainAppContent />
    </ResortProvider>
  );
}

export default App;
