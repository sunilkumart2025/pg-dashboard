const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  month: {
    type: String, // e.g., '2023-10'
    required: true,
  },
  rent: {
    type: Number,
    required: true,
  },
  electricity: {
    type: Number,
    default: 0,
  },
  water: {
    type: Number,
    default: 0,
  },
  maintenance: {
    type: Number,
    default: 0,
  },
  fines: {
    type: Number,
    default: 0,
  },
  total: {
    type: Number,
    required: true,
  },
  dueDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'paid', 'overdue'],
    default: 'pending',
  },
  paidAt: {
    type: Date,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Bill', billSchema);
