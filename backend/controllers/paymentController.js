const Payment = require('../models/Payment');
const Bill = require('../models/Bill');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// @desc    Create Razorpay order
// @route   POST /api/payments/order
// @access  Private
const createOrder = async (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body;

  try {
    const options = {
      amount: amount * 100, // amount in paise
      currency,
      receipt,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error creating order' });
  }
};

// @desc    Verify payment signature
// @route   POST /api/payments/verify
// @access  Private
const verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, userId, billId, amount } = req.body;

  const generated_signature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');

  if (generated_signature === razorpay_signature) {
    try {
      // Save payment record
      const payment = await Payment.create({
        user: userId,
        bill: billId,
        amount,
        method: 'razorpay',
        transactionId: razorpay_payment_id,
        status: 'completed',
      });

      // Update bill status
      const bill = await Bill.findById(billId);
      if (bill) {
        bill.status = 'paid';
        bill.paidAt = new Date();
        await bill.save();
      }

      res.json({ message: 'Payment verified and recorded', payment });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Error saving payment' });
    }
  } else {
    res.status(400).json({ message: 'Invalid payment signature' });
  }
};

// @desc    Get payments for user
// @route   GET /api/payments/user/:userId
// @access  Private
const getPaymentsByUser = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.params.userId }).populate('bill');
    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get all payments
// @route   GET /api/payments
// @access  Private/Admin
const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find({}).populate('user').populate('bill');
    res.json(payments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  getPaymentsByUser,
  getAllPayments,
};
