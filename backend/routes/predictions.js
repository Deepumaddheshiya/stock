import express from 'express';
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import { fileURLToPath } from 'url';
import StockMove from '../models/StockMove.js';
import Product from '../models/Product.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();
const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// All routes require authentication
router.use(authenticate);

// @route   POST /api/predictions/demand-forecast
// @desc    Generate demand forecast for a product
// @access  Private (manager, admin)
router.post('/demand-forecast', authorize('manager', 'admin'), async (req, res) => {
  try {
    const { productId, periods = 30 } = req.body;

    if (!productId) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Get historical stock moves
    const stockMoves = await StockMove.find({
      productId,
      moveType: { $in: ['receipt', 'delivery'] },
      status: 'completed'
    })
      .sort({ timestamp: 1 })
      .limit(1000);

    if (stockMoves.length < 10) {
      return res.status(400).json({ 
        message: 'Insufficient historical data for forecasting (minimum 10 records required)' 
      });
    }

    // Prepare data for Python script
    const historicalData = stockMoves.map(move => ({
      date: move.timestamp.toISOString().split('T')[0],
      quantity: move.moveType === 'receipt' ? move.quantity : -move.quantity
    }));

    // Write data to temporary JSON file
    const fs = await import('fs/promises');
    const dataPath = path.join(__dirname, '../ml-predictions/temp_data.json');
    await fs.writeFile(dataPath, JSON.stringify(historicalData));

    // Execute Python prediction script
    const scriptPath = path.join(__dirname, '../../ml-predictions/demand_forecast.py');
    const { stdout, stderr } = await execAsync(
      `python "${scriptPath}" "${dataPath}" ${periods}`
    );

    if (stderr && !stderr.includes('Warning')) {
      console.error('Python script error:', stderr);
      return res.status(500).json({ message: 'Prediction failed', error: stderr });
    }

    const predictions = JSON.parse(stdout);

    res.json({
      productId,
      productName: product.name,
      productSku: product.sku,
      historicalDataPoints: stockMoves.length,
      forecast: predictions,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Demand forecast error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/predictions/anomaly-detection
// @desc    Detect anomalies in stock movements
// @access  Private (manager, admin)
router.post('/anomaly-detection', authorize('manager', 'admin'), async (req, res) => {
  try {
    const { productId, days = 30 } = req.body;

    const query = { status: 'completed' };
    if (productId) query.productId = productId;

    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    query.timestamp = { $gte: startDate, $lte: endDate };

    const stockMoves = await StockMove.find(query)
      .populate('productId', 'sku name')
      .sort({ timestamp: 1 });

    if (stockMoves.length < 10) {
      return res.status(400).json({ 
        message: 'Insufficient data for anomaly detection' 
      });
    }

    // Prepare data
    const data = stockMoves.map(move => ({
      date: move.timestamp.toISOString(),
      quantity: move.quantity,
      moveType: move.moveType,
      productId: move.productId._id.toString(),
      productSku: move.productId.sku
    }));

    // Write data to temporary JSON file
    const fs = await import('fs/promises');
    const dataPath = path.join(__dirname, '../ml-predictions/temp_anomaly_data.json');
    await fs.writeFile(dataPath, JSON.stringify(data));

    // Execute Python anomaly detection script
    const scriptPath = path.join(__dirname, '../../ml-predictions/anomaly_detection.py');
    const { stdout, stderr } = await execAsync(
      `python "${scriptPath}" "${dataPath}"`
    );

    if (stderr && !stderr.includes('Warning')) {
      console.error('Python script error:', stderr);
      return res.status(500).json({ message: 'Anomaly detection failed', error: stderr });
    }

    const anomalies = JSON.parse(stdout);

    res.json({
      anomalies,
      totalRecords: stockMoves.length,
      period: { startDate, endDate },
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Anomaly detection error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

