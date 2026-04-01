const express = require('express');
const Borrowing = require('../models/Borrowing');
const Inventory = require('../models/Inventory');
const { auth, roleAuth } = require('../middleware/auth');

const router = express.Router();

// Borrow item
router.post('/', auth, async (req, res) => {
  const { itemId } = req.body;

  try {
    const item = await Inventory.findById(itemId);
    if (!item || item.status !== 'available') {
      return res.status(400).json({ message: 'Item not available' });
    }

    const borrowing = new Borrowing({ item: itemId, borrower: req.user.id });
    await borrowing.save();

    item.status = 'borrowed';
    await item.save();

    res.json(borrowing);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Return item
router.put('/:id/return', auth, async (req, res) => {
  try {
    const borrowing = await Borrowing.findById(req.params.id);
    if (!borrowing || borrowing.borrower.toString() !== req.user.id) {
      return res.status(404).json({ message: 'Borrowing not found' });
    }

    borrowing.returnDate = new Date();
    borrowing.status = 'returned';
    await borrowing.save();

    const item = await Inventory.findById(borrowing.item);
    item.status = 'available';
    await item.save();

    res.json(borrowing);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's borrowings
router.get('/my', auth, async (req, res) => {
  try {
    const borrowings = await Borrowing.find({ borrower: req.user.id }).populate('item');
    res.json(borrowings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all borrowings (admin/teacher)
router.get('/', [auth, roleAuth(['admin', 'teacher'])], async (req, res) => {
  try {
    const borrowings = await Borrowing.find().populate('item borrower');
    res.json(borrowings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;