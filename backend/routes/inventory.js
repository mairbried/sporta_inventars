const express = require('express');
const { body, validationResult } = require('express-validator');
const Inventory = require('../models/Inventory');
const { auth, roleAuth } = require('../middleware/auth');

const router = express.Router();

// Get all inventory
router.get('/', auth, async (req, res) => {
  try {
    const inventory = await Inventory.find();
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Search inventory
router.get('/search', auth, async (req, res) => {
  const { q } = req.query;
  try {
    const inventory = await Inventory.find({ name: { $regex: q, $options: 'i' } });
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new item (admin/teacher)
router.post('/', [auth, roleAuth(['admin', 'teacher'])], [
  body('name').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, description, category, quantity, location } = req.body;

  try {
    const item = new Inventory({ name, description, category, quantity, location });
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update item (admin/teacher)
router.put('/:id', [auth, roleAuth(['admin', 'teacher'])], async (req, res) => {
  const { name, description, category, status, quantity, location } = req.body;

  try {
    const item = await Inventory.findByIdAndUpdate(req.params.id, { name, description, category, status, quantity, location }, { new: true });
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete item (admin only)
router.delete('/:id', [auth, roleAuth(['admin'])], async (req, res) => {
  try {
    const item = await Inventory.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;