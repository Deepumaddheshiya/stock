import express from 'express';
import { body, validationResult } from 'express-validator';
import StockMove from '../models/StockMove.js';
import Product from '../models/Product.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// @route   GET /api/stock-moves
// @desc    Get all stock moves
// @access  Private
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 100, productId, locationId, moveType, startDate, endDate } = req.query;
    const query = {};

    if (productId) query.productId = productId;
    if (locationId) query.locationId = locationId;
    if (moveType) query.moveType = moveType;

    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) query.timestamp.$gte = new Date(startDate);
      if (endDate) query.timestamp.$lte = new Date(endDate);
    }

    const stockMoves = await StockMove.find(query)
      .populate('productId', 'sku name')
      .populate('locationId', 'code name')
      .populate('userId', 'username fullName')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ timestamp: -1 });

    const total = await StockMove.countDocuments(query);

    res.json({
      stockMoves,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get stock moves error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/stock-moves
// @desc    Create stock move (receipt, delivery, transfer, etc.)
// @access  Private (warehouse_staff, manager, admin)
router.post('/', [
  authorize('warehouse_staff', 'manager', 'admin'),
  body('productId').notEmpty().withMessage('Product ID is required'),
  body('locationId').notEmpty().withMessage('Location ID is required'),
  body('moveType').isIn(['receipt', 'delivery', 'transfer', 'adjustment', 'return']).withMessage('Invalid move type'),
  body('quantity').isNumeric().withMessage('Quantity must be a number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { productId, locationId, moveType, quantity, reference, referenceNumber, notes } = req.body;

    // Get product
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Create stock move
    const stockMove = await StockMove.create({
      productId,
      locationId,
      moveType,
      quantity,
      reference,
      referenceNumber,
      notes,
      userId: req.user._id,
      status: 'completed'
    });

    // Update product stock
    let locationStock = product.stockByLocation.find(
      s => s.locationId.toString() === locationId.toString()
    );

    if (!locationStock) {
      product.stockByLocation.push({
        locationId,
        quantity: 0,
        reserved: 0
      });
      locationStock = product.stockByLocation[product.stockByLocation.length - 1];
    }

    // Update stock based on move type
    if (moveType === 'receipt' || moveType === 'return') {
      locationStock.quantity += quantity;
      product.totalStock += quantity;
    } else if (moveType === 'delivery') {
      if (locationStock.quantity < quantity) {
        return res.status(400).json({ message: 'Insufficient stock' });
      }
      locationStock.quantity -= quantity;
      product.totalStock -= quantity;
    } else if (moveType === 'adjustment') {
      locationStock.quantity = quantity;
      // Recalculate total stock
      product.totalStock = product.stockByLocation.reduce((sum, loc) => sum + loc.quantity, 0);
    }

    await product.save();

    // Populate and emit real-time update
    await stockMove.populate([
      { path: 'productId', select: 'sku name' },
      { path: 'locationId', select: 'code name' },
      { path: 'userId', select: 'username fullName' }
    ]);

    const io = req.app.get('io');
    if (io) {
      io.emit('stock:move', stockMove);
      io.emit('product:updated', product);
      io.emit('dashboard:update', { type: 'stock_move', data: stockMove });
    }

    res.status(201).json(stockMove);
  } catch (error) {
    console.error('Create stock move error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/stock-moves/:id
// @desc    Get single stock move
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const stockMove = await StockMove.findById(req.params.id)
      .populate('productId', 'sku name')
      .populate('locationId', 'code name')
      .populate('userId', 'username fullName');

    if (!stockMove) {
      return res.status(404).json({ message: 'Stock move not found' });
    }

    res.json(stockMove);
  } catch (error) {
    console.error('Get stock move error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

