const User = require('../models/User');
const Room = require('../models/Room');

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).populate('room').select('-password');
    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private/Admin or Own
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('room').select('-password');

    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a user
// @route   POST /api/users
// @access  Private/Admin
const createUser = async (req, res) => {
  const { name, email, password, role, phone, address, roomNumber } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    let room = null;
    if (roomNumber) {
      room = await Room.findOne({ roomNumber });
      if (!room) {
        return res.status(400).json({ message: 'Room not found' });
      }
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'tenant',
      phone,
      address,
      room: room ? room._id : null,
    });

    if (user) {
      // Add user to room occupants if room assigned
      if (room) {
        room.occupants.push(user._id);
        await room.save();
      }

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin or Own
const updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;
      user.phone = req.body.phone || user.phone;
      user.address = req.body.address || user.address;
      user.role = req.body.role || user.role;

      if (req.body.password) {
        user.password = req.body.password;
      }

      // Handle room assignment
      if (req.body.roomNumber !== undefined) {
        // Remove from old room
        if (user.room) {
          const oldRoom = await Room.findById(user.room);
          if (oldRoom) {
            oldRoom.occupants = oldRoom.occupants.filter(id => id.toString() !== user._id.toString());
            await oldRoom.save();
          }
        }

        // Assign to new room
        if (req.body.roomNumber) {
          const newRoom = await Room.findOne({ roomNumber: req.body.roomNumber });
          if (newRoom) {
            user.room = newRoom._id;
            newRoom.occupants.push(user._id);
            await newRoom.save();
          } else {
            return res.status(400).json({ message: 'Room not found' });
          }
        } else {
          user.room = null;
        }
      }

      const updatedUser = await user.save();
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      // Remove from room
      if (user.room) {
        const room = await Room.findById(user.room);
        if (room) {
          room.occupants = room.occupants.filter(id => id.toString() !== user._id.toString());
          await room.save();
        }
      }

      await user.remove();
      res.json({ message: 'User removed' });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
