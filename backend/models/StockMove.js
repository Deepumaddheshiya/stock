import mongoose from 'mongoose';

const stockMoveSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  locationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',
    required: true
  },
  moveType: {
    type: String,
    enum: ['receipt', 'delivery', 'transfer', 'adjustment', 'return'],
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  reference: {
    type: String,
    trim: true
  },
  referenceNumber: {
    type: String,
    trim: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  notes: {
    type: String,
    trim: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'cancelled'],
    default: 'pending'
  }
}, {
  timestamps: true
});

stockMoveSchema.index({ productId: 1, timestamp: -1 });
stockMoveSchema.index({ locationId: 1, timestamp: -1 });
stockMoveSchema.index({ moveType: 1, timestamp: -1 });
stockMoveSchema.index({ timestamp: -1 });

export default mongoose.model('StockMove', stockMoveSchema);

