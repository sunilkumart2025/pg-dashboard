const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: ['maintenance', 'staff', 'groceries', 'utilities', 'repairs', 'other'],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  receipt: {
    type: String, // URL or path to receipt image
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Expense', expenseSchema);
