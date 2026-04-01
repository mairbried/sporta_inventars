const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Inventory = require('./models/Inventory');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Seed users
    const users = [
      { email: 'admin@example.com', password: 'password', name: 'Admin User', role: 'admin' },
      { email: 'teacher@example.com', password: 'password', name: 'Teacher User', role: 'teacher' },
      { email: 'student@example.com', password: 'password', name: 'Student User', role: 'student' },
    ];

    for (const user of users) {
      const existing = await User.findOne({ email: user.email });
      if (existing) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        existing.password = hashedPassword;
        await existing.save();
        console.log(`User ${user.email} updated`);
      } else {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        const newUser = new User({ ...user, password: hashedPassword });
        await newUser.save();
        console.log(`User ${user.email} created`);
      }
    }

    // Seed inventory
    const items = [
      { name: 'Basketball', description: 'Standard basketball', category: 'Ball', quantity: 5, location: 'Gym A' },
      { name: 'Soccer Ball', description: 'Size 5 soccer ball', category: 'Ball', quantity: 3, location: 'Field' },
      { name: 'Tennis Racket', description: 'Adult tennis racket', category: 'Racket', quantity: 10, location: 'Tennis Court' },
      { name: 'Volleyball', description: 'Indoor volleyball', category: 'Ball', quantity: 4, location: 'Gym B' },
    ];

    for (const item of items) {
      const existing = await Inventory.findOne({ name: item.name });
      if (!existing) {
        const newItem = new Inventory(item);
        await newItem.save();
        console.log(`Item ${item.name} created`);
      }
    }

    console.log('Seeding completed');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();