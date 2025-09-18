const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define SuperAdmin schema directly since we can't import TypeScript modules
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

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/school-admin-portal';

async function initDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if super admin already exists
    const existingSuperAdmin = await SuperAdmin.findOne({ email: 'admin@schoolportal.com' });
    
    if (existingSuperAdmin) {
      console.log('Super admin already exists');
      return;
    }

    // Create default super admin
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const superAdmin = new SuperAdmin({
      email: 'admin@schoolportal.com',
      password: hashedPassword,
    });

    await superAdmin.save();
    console.log('Default super admin created:');
    console.log('Email: admin@schoolportal.com');
    console.log('Password: admin123');
    
  } catch (error) {
    console.error('Error initializing database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

initDatabase();
