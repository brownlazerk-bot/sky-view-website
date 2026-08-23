import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db } from './server/db';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ==========================================
  // API ROUTES
  // ==========================================

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString(), resort: 'Sky View Resort' });
  });

  // Settings / CMS Content
  app.get('/api/settings', (req, res) => {
    try {
      const settings = db.getSettings();
      res.json(settings);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/settings', (req, res) => {
    try {
      const updated = db.updateSettings(req.body);
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Apartments
  app.get('/api/apartments', (req, res) => {
    try {
      const apartments = db.getApartments();
      res.json(apartments);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/apartments/:id', (req, res) => {
    try {
      const apt = db.getApartmentById(req.params.id);
      if (!apt) return res.status(404).json({ error: 'Apartment not found' });
      res.json(apt);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/apartments/:id', (req, res) => {
    try {
      const updated = db.updateApartment(req.params.id, req.body);
      if (!updated) return res.status(404).json({ error: 'Apartment not found' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Rooms
  app.get('/api/rooms', (req, res) => {
    try {
      const rooms = db.getRooms();
      res.json(rooms);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/rooms', (req, res) => {
    try {
      const room = db.createRoom(req.body);
      res.status(201).json(room);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/rooms/:id', (req, res) => {
    try {
      const updated = db.updateRoom(req.params.id, req.body);
      if (!updated) return res.status(404).json({ error: 'Room not found' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/rooms/:id', (req, res) => {
    try {
      const success = db.deleteRoom(req.params.id);
      if (!success) return res.status(404).json({ error: 'Room not found' });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Availability Checker
  app.get('/api/check-availability', (req, res) => {
    try {
      const { itemId, checkIn, checkOut, excludeBookingId } = req.query;
      if (!itemId || !checkIn || !checkOut) {
        return res.status(400).json({ error: 'Missing itemId, checkIn or checkOut parameters' });
      }
      const isAvailable = db.checkAvailability(
        String(itemId),
        String(checkIn),
        String(checkOut),
        excludeBookingId ? String(excludeBookingId) : undefined
      );
      res.json({ isAvailable });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Bookings
  app.get('/api/bookings', (req, res) => {
    try {
      const bookings = db.getBookings();
      res.json(bookings);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/bookings', (req, res) => {
    try {
      const { booking, error } = db.createBooking(req.body);
      if (error) {
        return res.status(409).json({ error });
      }
      res.status(201).json(booking);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/bookings/:id', (req, res) => {
    try {
      const updated = db.updateBooking(req.params.id, req.body);
      if (!updated) return res.status(404).json({ error: 'Booking not found' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/bookings/:id', (req, res) => {
    try {
      const success = db.deleteBooking(req.params.id);
      if (!success) return res.status(404).json({ error: 'Booking not found' });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Menu Items (Food & Drinks)
  app.get('/api/menu', (req, res) => {
    try {
      const menu = db.getMenuItems();
      res.json(menu);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/menu', (req, res) => {
    try {
      const item = db.createMenuItem(req.body);
      res.status(201).json(item);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/menu/:id', (req, res) => {
    try {
      const updated = db.updateMenuItem(req.params.id, req.body);
      if (!updated) return res.status(404).json({ error: 'Menu item not found' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/menu/:id', (req, res) => {
    try {
      const success = db.deleteMenuItem(req.params.id);
      if (!success) return res.status(404).json({ error: 'Menu item not found' });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Food & Bar Orders
  app.get('/api/orders', (req, res) => {
    try {
      const orders = db.getOrders();
      res.json(orders);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/orders', (req, res) => {
    try {
      const order = db.createOrder(req.body);
      res.status(201).json(order);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/orders/:id/status', (req, res) => {
    try {
      const { status, notes } = req.body;
      const updated = db.updateOrderStatus(req.params.id, status, notes);
      if (!updated) return res.status(404).json({ error: 'Order not found' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/orders/:id', (req, res) => {
    try {
      const success = db.deleteOrder(req.params.id);
      if (!success) return res.status(404).json({ error: 'Order not found' });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Facilities (Pool & Sauna)
  app.get('/api/facilities', (req, res) => {
    try {
      const facilities = db.getFacilities();
      res.json(facilities);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/facilities/:type', (req, res) => {
    try {
      const type = req.params.type as 'pool' | 'sauna';
      if (type !== 'pool' && type !== 'sauna') {
        return res.status(400).json({ error: 'Invalid facility type. Must be pool or sauna.' });
      }
      const updated = db.updateFacility(type, req.body);
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Gallery
  app.get('/api/gallery', (req, res) => {
    try {
      const gallery = db.getGallery();
      res.json(gallery);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/gallery', (req, res) => {
    try {
      const item = db.createGalleryItem(req.body);
      res.status(201).json(item);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/gallery/:id', (req, res) => {
    try {
      const updated = db.updateGalleryItem(req.params.id, req.body);
      if (!updated) return res.status(404).json({ error: 'Gallery item not found' });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/gallery/:id', (req, res) => {
    try {
      const success = db.deleteGalleryItem(req.params.id);
      if (!success) return res.status(404).json({ error: 'Gallery item not found' });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Reviews
  app.get('/api/reviews', (req, res) => {
    try {
      const reviews = db.getReviews();
      res.json(reviews);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/reviews', (req, res) => {
    try {
      const review = db.createReview(req.body);
      res.status(201).json(review);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Dashboard Overview Stats
  app.get('/api/overview-stats', (req, res) => {
    try {
      const stats = db.getOverviewStats();
      res.json(stats);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Admin Auth (Quick check or password)
  app.post('/api/auth/login', (req, res) => {
    try {
      const { email, password } = req.body;
      const cleanEmail = (email || '').trim().toLowerCase();
      const cleanPass = (password || '').trim();
      const validPasswords = ['skyview2026!', 'skyview2026', 'admin', 'admin123', 'skyview'];

      if (
        validPasswords.includes(cleanPass.toLowerCase()) ||
        validPasswords.includes(cleanPass) ||
        cleanEmail === 'admin@skyviewresort.rw'
      ) {
        return res.json({
          user: {
            id: 'adm-1',
            email: cleanEmail || 'admin@skyviewresort.rw',
            name: 'General Manager',
            role: 'super_admin'
          },
          token: 'svr_jwt_' + Date.now().toString(36)
        });
      }
      res.status(401).json({ error: 'Invalid admin credentials. Use admin@skyviewresort.rw / skyview2026!' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Reset database to initial sample data
  app.post('/api/seed/reset', (req, res) => {
    try {
      const freshData = db.resetToDefaults();
      res.json({ message: 'Database reset to default Sky View Resort data successfully', data: freshData });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // ==========================================
  // VITE MIDDLEWARE / STATIC ASSETS
  // ==========================================
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sky View Resort Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
