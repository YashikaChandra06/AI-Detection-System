const express = require('express');
const multer = require('multer');
const axios = require('axios');
const auth = require('../middleware/auth');
const Scan = require('../models/Scan');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Analyze audio
router.post('/audio', auth, upload.single('audio'), async (req, res) => {
  try {
    const filePath = req.file.path;
    // Call AI service
    const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/analyze/audio`, {
      filePath
    });
    const { trustScore, riskLevel, details } = aiResponse.data;

    // Save to database
    const scan = new Scan({
      userId: req.user._id,
      type: 'audio',
      fileName: req.file.originalname,
      trustScore,
      riskLevel,
      details
    });
    await scan.save();

    res.json({ trustScore, riskLevel, details });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Analyze video
router.post('/video', auth, upload.single('video'), async (req, res) => {
  try {
    const filePath = req.file.path;
    const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/analyze/video`, {
      filePath
    });
    const { trustScore, riskLevel, details } = aiResponse.data;

    const scan = new Scan({
      userId: req.user._id,
      type: 'video',
      fileName: req.file.originalname,
      trustScore,
      riskLevel,
      details
    });
    await scan.save();

    res.json({ trustScore, riskLevel, details });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Analyze text
router.post('/text', auth, async (req, res) => {
  try {
    const { text } = req.body;
    const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/analyze/text`, {
      text
    });
    const { trustScore, riskLevel, details } = aiResponse.data;

    const scan = new Scan({
      userId: req.user._id,
      type: 'text',
      content: text,
      trustScore,
      riskLevel,
      details
    });
    await scan.save();

    res.json({ trustScore, riskLevel, details });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;