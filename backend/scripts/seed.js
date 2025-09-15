const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Room = require('../models/Room');
const Bill = require('../models/Bill');
const connectDB = require('../config/db');

dotenv.config();

connectDB();

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Room.deleteMany();
    await Bill.deleteMany();

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: '123456',
      role: 'admin',
    });

    // Create rooms
    const rooms = await Room.insertMany([
      {
        roomNumber: '101',
        type: 'single',
        capacity: 1,
        rent: 5000,
        amenities: ['WiFi', 'AC'],
        description: 'Single room with AC and WiFi',
      },
      {
        roomNumber: '102',
        type: 'shared',
        capacity: 2,
        rent: 3000,
        amenities: ['WiFi'],
        description: 'Shared room with WiFi',
      },
    ]);

    // Create tenants
    const tenants = await User.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: '123456',
        role: 'tenant',
        phone: '1234567890',
        room: rooms[0]._id,
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: '123456',
        role: 'tenant',
        phone: '0987654321',
        room: rooms[1]._id,
      },
    ]);

    // Assign tenants to rooms
    rooms[0].occupants.push(tenants[0]._id);
    rooms[1].occupants.push(tenants[1]._id);
    await rooms[0].save();
    await rooms[1].save();

    // Create bills
    await Bill.insertMany([
      {
        user: tenants[0]._id,
        month: '2023-10',
        rent: 5000,
        electricity: 500,
        water: 200,
        total: 5700,
        dueDate: new Date('2023-11-05'),
      },
      {
        user: tenants[1]._id,
        month: '2023-10',
        rent: 3000,
        electricity: 300,
        water: 150,
        total: 3450,
        dueDate: new Date('2023-11-05'),
      },
    ]);

    console.log('Data seeded successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
