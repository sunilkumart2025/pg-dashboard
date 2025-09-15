const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
    unique: true,
  },
  type: {
    type: String,
    enum: ['single', 'shared'],
    required: true,
  },
  capacity: {
    type: Number,
    required: true,
  },
  occupants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }],
  rent: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['available', 'occupied', 'maintenance'],
    default: 'available',
  },
  amenities: [String], // e.g., ['WiFi', 'AC', 'Attached Bathroom']
  description: {
    type: String,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Room', roomSchema);
