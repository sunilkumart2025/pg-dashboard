const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

router.route('/')
  .get(protect, authorizeRoles('admin'), getUsers)
  .post(protect, authorizeRoles('admin'), createUser);

router.route('/:id')
  .get(protect, authorizeRoles('admin', 'tenant'), getUserById)
  .put(protect, authorizeRoles('admin', 'tenant'), updateUser)
  .delete(protect, authorizeRoles('admin'), deleteUser);

module.exports = router;
