const mongoose = require('mongoose');

const scanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['audio', 'video', 'text'], required: true },
  fileName: { type: String },
  content: { type: String }, // for text
  trustScore: { type: Number, required: true },
  riskLevel: { type: String, enum: ['Safe', 'Suspicious', 'High Risk'], required: true },
  details: {
    audioScore: { type: Number },
    videoScore: { type: Number },
    textScore: { type: Number },
    metadataScore: { type: Number }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scan', scanSchema);