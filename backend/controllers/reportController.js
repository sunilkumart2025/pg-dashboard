const Bill = require('../models/Bill');
const Payment = require('../models/Payment');
const Expense = require('../models/Expense');
const User = require('../models/User');
const { generatePDF } = require('../utils/pdfUtils');
const { generateExcel } = require('../utils/excelUtils');

// @desc    Get income vs expense report
// @route   GET /api/reports/income-expense
// @access  Private/Admin
const getIncomeExpenseReport = async (req, res) => {
  try {
    const { year, month } = req.query;

    let matchCondition = {};
    if (year) {
      matchCondition.$expr = {
        $eq: [{ $year: '$createdAt' }, parseInt(year)],
      };
    }
    if (month) {
      matchCondition.$expr = {
        ...matchCondition.$expr,
        $eq: [{ $month: '$createdAt' }, parseInt(month)],
      };
    }

    // Calculate total income from payments
    const incomeResult = await Payment.aggregate([
      { $match: { status: 'completed', ...matchCondition } },
      {
        $group: {
          _id: null,
          totalIncome: { $sum: '$amount' },
        },
      },
    ]);

    // Calculate total expenses
    const expenseResult = await Expense.aggregate([
      { $match: matchCondition },
      {
        $group: {
          _id: null,
          totalExpense: { $sum: '$amount' },
        },
      },
    ]);

    const totalIncome = incomeResult[0]?.totalIncome || 0;
    const totalExpense = expenseResult[0]?.totalExpense || 0;
    const netIncome = totalIncome - totalExpense;

    res.json({
      totalIncome,
      totalExpense,
      netIncome,
      period: { year, month },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get payment status report
// @route   GET /api/reports/payment-status
// @access  Private/Admin
const getPaymentStatusReport = async (req, res) => {
  try {
    const { month } = req.query;

    let matchCondition = {};
    if (month) {
      matchCondition.month = month;
    }

    const bills = await Bill.find(matchCondition).populate('user', 'name email');

    const paid = bills.filter(bill => bill.status === 'paid').length;
    const pending = bills.filter(bill => bill.status === 'pending').length;
    const overdue = bills.filter(bill => bill.status === 'overdue').length;

    res.json({
      paid,
      pending,
      overdue,
      total: bills.length,
      period: { month },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Export bills to PDF
// @route   GET /api/reports/bills/pdf
// @access  Private/Admin
const exportBillsPDF = async (req, res) => {
  try {
    const bills = await Bill.find({}).populate('user', 'name email');
    const pdfBuffer = await generatePDF(bills, 'bills');

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=bills-report.pdf');
    res.send(pdfBuffer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Export expenses to Excel
// @route   GET /api/reports/expenses/excel
// @access  Private/Admin
const exportExpensesExcel = async (req, res) => {
  try {
    const expenses = await Expense.find({}).populate('recordedBy', 'name');
    const excelBuffer = await generateExcel(expenses, 'expenses');

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=expenses-report.xlsx');
    res.send(excelBuffer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getIncomeExpenseReport,
  getPaymentStatusReport,
  exportBillsPDF,
  exportExpensesExcel,
};
