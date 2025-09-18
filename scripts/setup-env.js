const fs = require('fs');
const path = require('path');

const envContent = `MONGODB_URI=mongodb://localhost:27017/school-admin-portal
NEXTAUTH_SECRET=your-secret-key-here-change-this-in-production
NEXTAUTH_URL=http://localhost:3000`;

const envPath = path.join(__dirname, '..', '.env.local');

if (fs.existsSync(envPath)) {
  console.log('✅ .env.local file already exists');
  console.log('📝 Please update the MONGODB_URI with your MongoDB connection string');
} else {
  try {
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env.local file');
    console.log('📝 Please update the MONGODB_URI with your MongoDB connection string');
    console.log('🔗 For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/school-admin-portal');
    console.log('🔗 For Local MongoDB: mongodb://localhost:27017/school-admin-portal');
  } catch (error) {
    console.error('❌ Error creating .env.local file:', error.message);
  }
}

