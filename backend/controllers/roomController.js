const Room = require('../models/Room');
const User = require('../models/User');

// @desc    Get all rooms
// @route   GET /api/rooms
// @access  Private/Admin
const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({}).populate('occupants', 'name email');
    res.json(rooms);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single room
// @route   GET /api/rooms/:id
// @access  Private/Admin
const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate('occupants', 'name email');

    if (room) {
      res.json(room);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a room
// @route   POST /api/rooms
// @access  Private/Admin
const createRoom = async (req, res) => {
  const { roomNumber, type, capacity, rent, amenities, description } = req.body;

  try {
    const roomExists = await Room.findOne({ roomNumber });
    if (roomExists) {
      return res.status(400).json({ message: 'Room already exists' });
    }

    const room = await Room.create({
      roomNumber,
      type,
      capacity,
      rent,
      amenities,
      description,
    });

    if (room) {
      res.status(201).json(room);
    } else {
      res.status(400).json({ message: 'Invalid room data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
const updateRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (room) {
      room.roomNumber = req.body.roomNumber || room.roomNumber;
      room.type = req.body.type || room.type;
      room.capacity = req.body.capacity || room.capacity;
      room.rent = req.body.rent || room.rent;
      room.status = req.body.status || room.status;
      room.amenities = req.body.amenities || room.amenities;
      room.description = req.body.description || room.description;

      const updatedRoom = await room.save();
      res.json(updatedRoom);
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Delete room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (room) {
      // Check if room has occupants
      if (room.occupants.length > 0) {
        return res.status(400).json({ message: 'Cannot delete room with occupants' });
      }

      await room.remove();
      res.json({ message: 'Room removed' });
    } else {
      res.status(404).json({ message: 'Room not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Assign tenant to room
// @route   PUT /api/rooms/:id/assign
// @access  Private/Admin
const assignTenant = async (req, res) => {
  const { userId } = req.body;

  try {
    const room = await Room.findById(req.params.id);
    const user = await User.findById(userId);

    if (!room) {
      return res.status(404).json({ message: 'Room not found' });
    }

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (room.occupants.length >= room.capacity) {
      return res.status(400).json({ message: 'Room is at full capacity' });
    }

    // Remove from old room if assigned
    if (user.room) {
      const oldRoom = await Room.findById(user.room);
      if (oldRoom) {
        oldRoom.occupants = oldRoom.occupants.filter(id => id.toString() !== userId);
        await oldRoom.save();
      }
    }

    // Assign to new room
    user.room = room._id;
    room.occupants.push(userId);

    await user.save();
    await room.save();

    res.json({ message: 'Tenant assigned to room successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  assignTenant,
};
