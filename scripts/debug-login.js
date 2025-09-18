const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define SuperAdmin schema exactly like in the API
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

// Test the exact same connection string that the API should be using
const MONGODB_URI = 'mongodb+srv://anusha:anusha@cluster0.5uzik80.mongodb.net/school-admin-portal';

async function debugLogin() {
  try {
    console.log('🔍 Debugging login process...');
    console.log('📡 Connection string:', MONGODB_URI);
    
    console.log('\n1. Connecting to MongoDB Atlas...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected successfully');

    console.log('\n2. Checking all super admins in database...');
    const allAdmins = await SuperAdmin.find({});
    console.log(`📊 Found ${allAdmins.length} super admin(s) in database:`);
    allAdmins.forEach((admin, index) => {
      console.log(`   ${index + 1}. Email: ${admin.email}, Created: ${admin.createdAt}`);
    });

    console.log('\n3. Testing specific login...');
    const email = 'admin@schoolportal.com';
    const password = 'admin123';
    
    const superAdmin = await SuperAdmin.findOne({ email: email.toLowerCase() });
    
    if (!superAdmin) {
      console.log('❌ Super admin not found!');
      console.log('🔍 Available emails:', allAdmins.map(a => a.email));
      return;
    }

    console.log('✅ Super admin found');
    console.log('📧 Email:', superAdmin.email);
    console.log('🔐 Password hash exists:', !!superAdmin.password);
    console.log('📅 Created:', superAdmin.createdAt);

    console.log('\n4. Testing password validation...');
    const isPasswordValid = await bcrypt.compare(password, superAdmin.password);
    console.log('🔑 Password valid:', isPasswordValid);

    if (isPasswordValid) {
      console.log('\n🎉 LOGIN SHOULD WORK!');
      console.log('If the API is still failing, there might be a connection issue.');
    } else {
      console.log('\n❌ PASSWORD MISMATCH!');
      console.log('The password in the database might be different.');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB');
  }
}

debugLogin();

