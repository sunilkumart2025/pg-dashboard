const express = require('express');
const router = express.Router();
const {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  assignTenant,
} = require('../controllers/roomController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

router.route('/')
  .get(protect, authorizeRoles('admin'), getRooms)
  .post(protect, authorizeRoles('admin'), createRoom);

router.route('/:id')
  .get(protect, authorizeRoles('admin'), getRoomById)
  .put(protect, authorizeRoles('admin'), updateRoom)
  .delete(protect, authorizeRoles('admin'), deleteRoom);

router.route('/:id/assign')
  .put(protect, authorizeRoles('admin'), assignTenant);

module.exports = router;
