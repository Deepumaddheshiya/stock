import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const initializeSocket = (io) => {
  // Authentication middleware for Socket.IO
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        return next(new Error('Authentication error: No token provided'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user || !user.isActive) {
        return next(new Error('Authentication error: User not found or inactive'));
      }

      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Authentication error: Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`✅ User connected: ${socket.user.username} (${socket.user.role})`);

    // Join user-specific room
    socket.join(`user:${socket.user._id}`);

    // Join role-based room
    socket.join(`role:${socket.user.role}`);

    // Join warehouse staff room for task queue updates
    if (socket.user.role === 'warehouse_staff' || socket.user.role === 'manager' || socket.user.role === 'admin') {
      socket.join('warehouse:staff');
    }

    // Handle task queue subscription
    socket.on('subscribe:task-queue', () => {
      socket.join('task-queue');
      console.log(`User ${socket.user.username} subscribed to task queue`);
    });

    // Handle dashboard subscription
    socket.on('subscribe:dashboard', () => {
      socket.join('dashboard');
      console.log(`User ${socket.user.username} subscribed to dashboard updates`);
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.user.username}`);
    });

    // Handle errors
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  });

  // Broadcast low stock alerts
  setInterval(async () => {
    try {
      const Product = (await import('../models/Product.js')).default;
      const lowStockProducts = await Product.find({
        isActive: true,
        lowStockAlert: true
      }).select('sku name availableStock reorderPoint');

      if (lowStockProducts.length > 0) {
        io.to('warehouse:staff').emit('alert:low-stock', {
          products: lowStockProducts,
          timestamp: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error('Error broadcasting low stock alerts:', error);
    }
  }, 60000); // Check every minute

  return io;
};

