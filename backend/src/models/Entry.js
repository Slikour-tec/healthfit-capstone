const mongoose = require('mongoose');

const EntrySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  metrics: {
    calories: { type: Number, default: 0 },
    steps: { type: Number, default: 0 },
    sleepHours: { type: Number, default: 0 },
    weight: { type: Number }
  },
  notes: String,
}, { timestamps: true });

EntrySchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('Entry', EntrySchema);
