import express from 'express';
import { body, validationResult } from 'express-validator';
import Location from '../models/Location.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// @route   GET /api/locations
// @desc    Get all locations
// @access  Private
router.get('/', async (req, res) => {
  try {
    const locations = await Location.find({ isActive: true }).sort({ code: 1 });
    res.json(locations);
  } catch (error) {
    console.error('Get locations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/locations
// @desc    Create new location
// @access  Private (admin, manager)
router.post('/', [
  authorize('admin', 'manager'),
  body('code').trim().notEmpty().withMessage('Location code is required'),
  body('name').trim().notEmpty().withMessage('Location name is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const location = await Location.create(req.body);
    res.status(201).json(location);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Location with this code already exists' });
    }
    console.error('Create location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/locations/:id
// @desc    Update location
// @access  Private (admin, manager)
router.put('/:id', authorize('admin', 'manager'), async (req, res) => {
  try {
    const location = await Location.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }

    res.json(location);
  } catch (error) {
    console.error('Update location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/locations/:id
// @desc    Delete location (soft delete)
// @access  Private (admin)
router.delete('/:id', authorize('admin'), async (req, res) => {
  try {
    const location = await Location.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!location) {
      return res.status(404).json({ message: 'Location not found' });
    }

    res.json({ message: 'Location deactivated successfully' });
  } catch (error) {
    console.error('Delete location error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

