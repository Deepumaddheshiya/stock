import mongoose from 'mongoose';

const customFieldSchema = new mongoose.Schema({
  name: String,
  value: mongoose.Schema.Types.Mixed,
  type: {
    type: String,
    enum: ['string', 'number', 'date', 'boolean']
  }
}, { _id: false });

const stockByLocationSchema = new mongoose.Schema({
  locationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Location',
    required: true
  },
  quantity: {
    type: Number,
    default: 0,
    min: 0
  },
  reserved: {
    type: Number,
    default: 0,
    min: 0
  }
}, { _id: false });

const productSchema = new mongoose.Schema({
  sku: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    trim: true
  },
  unit: {
    type: String,
    default: 'pcs'
  },
  barcode: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  qrCode: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  stockByLocation: [stockByLocationSchema],
  totalStock: {
    type: Number,
    default: 0,
    min: 0
  },
  reservedStock: {
    type: Number,
    default: 0,
    min: 0
  },
  availableStock: {
    type: Number,
    default: 0,
    min: 0
  },
  reorderPoint: {
    type: Number,
    default: 0
  },
  reorderQuantity: {
    type: Number,
    default: 0
  },
  costPrice: {
    type: Number,
    default: 0
  },
  sellingPrice: {
    type: Number,
    default: 0
  },
  customFields: [customFieldSchema],
  isActive: {
    type: Boolean,
    default: true
  },
  lowStockAlert: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes for performance
productSchema.index({ sku: 1 });
productSchema.index({ barcode: 1 });
productSchema.index({ qrCode: 1 });
productSchema.index({ category: 1 });
productSchema.index({ lowStockAlert: 1 });

// Virtual for available stock calculation
productSchema.virtual('calculatedAvailableStock').get(function() {
  return Math.max(0, this.totalStock - this.reservedStock);
});

// Update available stock before save
productSchema.pre('save', function(next) {
  this.availableStock = Math.max(0, this.totalStock - this.reservedStock);
  this.lowStockAlert = this.availableStock <= this.reorderPoint;
  next();
});

export default mongoose.model('Product', productSchema);

