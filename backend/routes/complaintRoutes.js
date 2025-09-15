const express = require('express');
const router = express.Router();
const {
  getComplaints,
  getComplaintsByUser,
  getComplaintById,
  createComplaint,
  updateComplaint,
  deleteComplaint,
} = require('../controllers/complaintController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

router.route('/')
  .get(protect, authorizeRoles('admin'), getComplaints)
  .post(protect, createComplaint);

router.route('/:id')
  .get(protect, getComplaintById)
  .put(protect, authorizeRoles('admin'), updateComplaint)
  .delete(protect, authorizeRoles('admin'), deleteComplaint);

router.route('/user/:userId')
  .get(protect, getComplaintsByUser);

module.exports = router;
