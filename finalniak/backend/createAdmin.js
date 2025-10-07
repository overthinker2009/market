require('dotenv').config(); 
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');


async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);


    const existingAdmin = await User.findOne({ isAdmin: true });
    if (existingAdmin) {
      console.log('Admin already exists:', existingAdmin.email);
      return process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('Overlord2009', 10); 
    const adminUser = new User({
      name: 'Site Admin',
      email: 'admin@example.com',   
      password: hashedPassword,
      isAdmin: true
    });

    await adminUser.save();
    console.log('✅ Admin created successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error creating admin:', err);
    process.exit(1);
  }
}

createAdmin();
