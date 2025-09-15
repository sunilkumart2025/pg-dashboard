const Bill = require('../models/Bill');
const User = require('../models/User');
const Room = require('../models/Room');

// @desc    Get all bills
// @route   GET /api/bills
// @access  Private/Admin
const getBills = async (req, res) => {
  try {
    const bills = await Bill.find({}).populate('user', 'name email');
    res.json(bills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get bills for a user
// @route   GET /api/bills/user/:userId
// @access  Private/Admin or Own
const getBillsByUser = async (req, res) => {
  try {
    const bills = await Bill.find({ user: req.params.userId });
    res.json(bills);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single bill
// @route   GET /api/bills/:id
// @access  Private/Admin or Own
const getBillById = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id).populate('user', 'name email');

    if (bill) {
      res.json(bill);
    } else {
      res.status(404).json({ message: 'Bill not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a bill
// @route   POST /api/bills
// @access  Private/Admin
const createBill = async (req, res) => {
  const { userId, month, rent, electricity, water, maintenance, fines, dueDate } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const total = rent + (electricity || 0) + (water || 0) + (maintenance || 0) + (fines || 0);

    const bill = await Bill.create({
      user: userId,
      month,
      rent,
      electricity,
      water,
      maintenance,
      fines,
      total,
      dueDate,
    });

    if (bill) {
      res.status(201).json(bill);
    } else {
      res.status(400).json({ message: 'Invalid bill data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update bill
// @route   PUT /api/bills/:id
// @access  Private/Admin
const updateBill = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);

    if (bill) {
      bill.rent = req.body.rent || bill.rent;
      bill.electricity = req.body.electricity || bill.electricity;
      bill.water = req.body.water || bill.water;
      bill.maintenance = req.body.maintenance || bill.maintenance;
      bill.fines = req.body.fines || bill.fines;
      bill.total = bill.rent + bill.electricity + bill.water + bill.maintenance + bill.fines;
      bill.dueDate = req.body.dueDate || bill.dueDate;
      bill.status = req.body.status || bill.status;

      const updatedBill = await bill.save();
      res.json(updatedBill);
    } else {
      res.status(404).json({ message: 'Bill not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete bill
// @route   DELETE /api/bills/:id
// @access  Private/Admin
const deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id);

    if (bill) {
      await bill.remove();
      res.json({ message: 'Bill removed' });
    } else {
      res.status(404).json({ message: 'Bill not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Generate monthly bills for all tenants
// @route   POST /api/bills/generate
// @access  Private/Admin
const generateMonthlyBills = async (req, res) => {
  const { month } = req.body; // e.g., '2023-10'

  try {
    const tenants = await User.find({ role: 'tenant' }).populate('room');

    const bills = [];

    for (const tenant of tenants) {
      if (tenant.room) {
        const room = await Room.findById(tenant.room);

        // Check if bill already exists for this month
        const existingBill = await Bill.findOne({ user: tenant._id, month });
        if (existingBill) continue;

        const bill = await Bill.create({
          user: tenant._id,
          month,
          rent: room.rent,
          electricity: 0, // To be updated later
          water: 0,
          maintenance: 0,
          fines: 0,
          total: room.rent,
          dueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5), // 5th of next month
        });

        bills.push(bill);
      }
    }

    res.status(201).json({ message: `${bills.length} bills generated`, bills });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getBills,
  getBillsByUser,
  getBillById,
  createBill,
  updateBill,
  deleteBill,
  generateMonthlyBills,
};
