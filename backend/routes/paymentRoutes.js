const express = require('express');
const router = express.Router();
const {
  createOrder,
  verifyPayment,
  getPaymentsByUser,
  getAllPayments,
} = require('../controllers/paymentController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

router.route('/order')
  .post(protect, createOrder);

router.route('/verify')
  .post(protect, verifyPayment);

router.route('/user/:userId')
  .get(protect, getPaymentsByUser);

router.route('/')
  .get(protect, authorizeRoles('admin'), getAllPayments);

module.exports = router;
