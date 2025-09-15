const Complaint = require('../models/Complaint');
const Notification = require('../models/Notification');

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private/Admin
const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({}).populate('user', 'name email').populate('assignedTo', 'name');
    res.json(complaints);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get complaints for a user
// @route   GET /api/complaints/user/:userId
// @access  Private
const getComplaintsByUser = async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.params.userId });
    res.json(complaints);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single complaint
// @route   GET /api/complaints/:id
// @access  Private
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id).populate('user', 'name email').populate('assignedTo', 'name');

    if (complaint) {
      res.json(complaint);
    } else {
      res.status(404).json({ message: 'Complaint not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a complaint
// @route   POST /api/complaints
// @access  Private
const createComplaint = async (req, res) => {
  const { title, description, category, priority } = req.body;

  try {
    const complaint = await Complaint.create({
      user: req.user._id,
      title,
      description,
      category,
      priority,
    });

    if (complaint) {
      // Create notification for user
      await Notification.create({
        user: req.user._id,
        title: 'Complaint Submitted',
        message: `Your complaint "${title}" has been submitted successfully.`,
        type: 'complaint_update',
      });

      res.status(201).json(complaint);
    } else {
      res.status(400).json({ message: 'Invalid complaint data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update complaint
// @route   PUT /api/complaints/:id
// @access  Private/Admin
const updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
      complaint.title = req.body.title || complaint.title;
      complaint.description = req.body.description || complaint.description;
      complaint.category = req.body.category || complaint.category;
      complaint.priority = req.body.priority || complaint.priority;
      complaint.status = req.body.status || complaint.status;
      complaint.assignedTo = req.body.assignedTo || complaint.assignedTo;

      if (req.body.status === 'resolved') {
        complaint.resolution = req.body.resolution;
        complaint.resolvedAt = new Date();
      }

      const updatedComplaint = await complaint.save();

      // Create notification for user
      await Notification.create({
        user: complaint.user,
        title: 'Complaint Update',
        message: `Your complaint "${complaint.title}" status has been updated to ${complaint.status}.`,
        type: 'complaint_update',
      });

      res.json(updatedComplaint);
    } else {
      res.status(404).json({ message: 'Complaint not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete complaint
// @route   DELETE /api/complaints/:id
// @access  Private/Admin
const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (complaint) {
      await complaint.remove();
      res.json({ message: 'Complaint removed' });
    } else {
      res.status(404).json({ message: 'Complaint not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getComplaints,
  getComplaintsByUser,
  getComplaintById,
  createComplaint,
  updateComplaint,
  deleteComplaint,
};
