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

async function testLogin() {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB Atlas');

    // Test login logic
    const email = 'admin@schoolportal.com';
    const password = 'admin123';

    console.log(`\nTesting login for: ${email}`);

    const superAdmin = await SuperAdmin.findOne({ email: email.toLowerCase() });
    
    if (!superAdmin) {
      console.log('❌ Super admin not found in database');
      return;
    }

    console.log('✅ Super admin found in database');
    console.log('Email:', superAdmin.email);
    console.log('Created at:', superAdmin.createdAt);

    const isPasswordValid = await bcrypt.compare(password, superAdmin.password);
    
    if (isPasswordValid) {
      console.log('✅ Password is valid');
      console.log('Login should work!');
    } else {
      console.log('❌ Password is invalid');
      console.log('This might be the issue');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

testLogin();

