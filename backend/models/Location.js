import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema({
  code: {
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
  type: {
    type: String,
    enum: ['warehouse', 'store', 'transit', 'damaged', 'other'],
    default: 'warehouse'
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  capacity: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

locationSchema.index({ code: 1 });
locationSchema.index({ type: 1 });

export default mongoose.model('Location', locationSchema);

