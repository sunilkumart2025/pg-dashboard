const express = require('express');
const router = express.Router();
const {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
} = require('../controllers/expenseController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

router.route('/')
  .get(protect, authorizeRoles('admin'), getExpenses)
  .post(protect, authorizeRoles('admin'), createExpense);

router.route('/:id')
  .get(protect, authorizeRoles('admin'), getExpenseById)
  .put(protect, authorizeRoles('admin'), updateExpense)
  .delete(protect, authorizeRoles('admin'), deleteExpense);

module.exports = router;
