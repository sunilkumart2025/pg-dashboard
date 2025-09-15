const express = require('express');
const router = express.Router();
const {
  getBills,
  getBillsByUser,
  getBillById,
  createBill,
  updateBill,
  deleteBill,
  generateMonthlyBills,
} = require('../controllers/billController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

router.route('/')
  .get(protect, authorizeRoles('admin'), getBills)
  .post(protect, authorizeRoles('admin'), createBill);

router.route('/:id')
  .get(protect, getBillById)
  .put(protect, authorizeRoles('admin'), updateBill)
  .delete(protect, authorizeRoles('admin'), deleteBill);

router.route('/user/:userId')
  .get(protect, getBillsByUser);

router.route('/generate')
  .post(protect, authorizeRoles('admin'), generateMonthlyBills);

module.exports = router;
