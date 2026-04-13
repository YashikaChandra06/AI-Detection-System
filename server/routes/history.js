const express = require('express');
const auth = require('../middleware/auth');
const Scan = require('../models/Scan');

const router = express.Router();

// Get scan history
router.get('/', auth, async (req, res) => {
  try {
    const scans = await Scan.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(scans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;