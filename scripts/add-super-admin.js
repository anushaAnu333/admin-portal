const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define SuperAdmin schema
const SuperAdminSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const SuperAdmin = mongoose.model('SuperAdmin', SuperAdminSchema);

// Your MongoDB Atlas connection string
const MONGODB_URI = 'mongodb+srv://anusha:anusha@cluster0.5uzik80.mongodb.net/school-admin-portal';

async function addSuperAdmin() {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB Atlas');

    // Check if super admin already exists
    const existingSuperAdmin = await SuperAdmin.findOne({ email: 'admin@schoolportal.com' });
    
    if (existingSuperAdmin) {
      console.log('✅ Super admin already exists');
      console.log('Email: admin@schoolportal.com');
      console.log('Password: admin123');
      return;
    }

    // Create super admin
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const superAdmin = new SuperAdmin({
      email: 'admin@schoolportal.com',
      password: hashedPassword,
    });

    await superAdmin.save();
    console.log('✅ Super admin created successfully!');
    console.log('Email: admin@schoolportal.com');
    console.log('Password: admin123');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

addSuperAdmin();

