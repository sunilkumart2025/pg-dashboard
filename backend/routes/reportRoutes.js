const express = require('express');
const router = express.Router();
const {
  getIncomeExpenseReport,
  getPaymentStatusReport,
  exportBillsPDF,
  exportExpensesExcel,
} = require('../controllers/reportController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

router.route('/income-expense')
  .get(protect, authorizeRoles('admin'), getIncomeExpenseReport);

router.route('/payment-status')
  .get(protect, authorizeRoles('admin'), getPaymentStatusReport);

router.route('/bills/pdf')
  .get(protect, authorizeRoles('admin'), exportBillsPDF);

router.route('/expenses/excel')
  .get(protect, authorizeRoles('admin'), exportExpensesExcel);

module.exports = router;
