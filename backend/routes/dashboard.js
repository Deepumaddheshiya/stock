import express from 'express';
import Product from '../models/Product.js';
import StockMove from '../models/StockMove.js';
import Location from '../models/Location.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// @route   GET /api/dashboard/kpis
// @desc    Get dashboard KPIs
// @access  Private
router.get('/kpis', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const dateFilter = {};

    if (startDate || endDate) {
      dateFilter.timestamp = {};
      if (startDate) dateFilter.timestamp.$gte = new Date(startDate);
      if (endDate) dateFilter.timestamp.$lte = new Date(endDate);
    }

    // Total Products
    const totalProducts = await Product.countDocuments({ isActive: true });

    // Total Stock Value
    const products = await Product.find({ isActive: true });
    const totalStockValue = products.reduce((sum, p) => {
      return sum + (p.totalStock * (p.costPrice || 0));
    }, 0);

    // Low Stock Items
    const lowStockItems = await Product.countDocuments({ 
      isActive: true, 
      lowStockAlert: true 
    });

    // Total Stock Moves
    const totalStockMoves = await StockMove.countDocuments(dateFilter);

    // Receipts count
    const receiptsCount = await StockMove.countDocuments({
      ...dateFilter,
      moveType: 'receipt'
    });

    // Deliveries count
    const deliveriesCount = await StockMove.countDocuments({
      ...dateFilter,
      moveType: 'delivery'
    });

    // Total Locations
    const totalLocations = await Location.countDocuments({ isActive: true });

    // Recent Stock Moves
    const recentMoves = await StockMove.find(dateFilter)
      .populate('productId', 'sku name')
      .populate('locationId', 'code name')
      .populate('userId', 'username')
      .sort({ timestamp: -1 })
      .limit(10);

    res.json({
      kpis: {
        totalProducts,
        totalStockValue: Math.round(totalStockValue * 100) / 100,
        lowStockItems,
        totalStockMoves,
        receiptsCount,
        deliveriesCount,
        totalLocations
      },
      recentMoves
    });
  } catch (error) {
    console.error('Get dashboard KPIs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/dashboard/task-queue
// @desc    Get WMS task queue (low stock alerts, pending moves)
// @access  Private
router.get('/task-queue', async (req, res) => {
  try {
    const lowStockProducts = await Product.find({
      isActive: true,
      lowStockAlert: true
    }).select('sku name availableStock reorderPoint reorderQuantity');

    const pendingMoves = await StockMove.find({
      status: 'pending'
    })
      .populate('productId', 'sku name')
      .populate('locationId', 'code name')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      lowStockAlerts: lowStockProducts,
      pendingMoves
    });
  } catch (error) {
    console.error('Get task queue error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

