# Quick Setup Guide

## 🚀 Quick Start (5 minutes)

### Step 1: Install MongoDB
Choose one option:

**Option A: MongoDB Atlas (Cloud - Easiest)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Sign up for free
3. Create a new cluster (free tier)
4. Create a database user
5. Get your connection string

**Option B: Local MongoDB**
1. Download from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Install and start the service

### Step 2: Set up Environment
Create a `.env.local` file in the project root:

```env
# For MongoDB Atlas (replace with your connection string)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school-admin-portal

# For Local MongoDB
# MONGODB_URI=mongodb://localhost:27017/school-admin-portal

NEXTAUTH_SECRET=your-secret-key-here-change-this-in-production
NEXTAUTH_URL=http://localhost:3000
```

### Step 3: Install and Run
```bash
npm install
npm run init-db
npm run dev
```

### Step 4: Access the Application
1. Open http://localhost:3000
2. Click "Super Admin Portal"
3. Login with:
   - Email: `admin@schoolportal.com`
   - Password: `admin123`

## 🎯 What You Can Do

### As Super Admin:
1. **Register Schools**: Add new schools to the system
2. **Create Users**: For each school, create accounts for:
   - School Admin
   - Super (School Super Admin)
   - Manager
   - Accountant

### As School User:
1. **Login**: Use credentials created by super admin
2. **View Dashboard**: See your role, school info, and account details

## 🔧 Troubleshooting

### MongoDB Connection Issues
- **Local MongoDB**: Make sure MongoDB service is running
- **MongoDB Atlas**: Check your connection string and network access settings

### Login Issues
- Make sure you ran `npm run init-db` to create the default super admin
- Check that your `.env.local` file is in the project root

### Port Issues
- If port 3000 is busy, Next.js will automatically use the next available port

## 📱 Features Overview

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Role-Based Access**: Different permissions for different user types
- **Session Management**: Secure login/logout functionality
- **Clean UI**: Modern interface with Tailwind CSS
- **Real-time Updates**: Immediate feedback on all actions

## 🆘 Need Help?

1. Check the main README.md for detailed documentation
2. Ensure all prerequisites are installed
3. Verify your MongoDB connection
4. Check the browser console for any errors

