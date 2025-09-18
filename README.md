# School Admin Portal

A comprehensive admin portal system built with Next.js 14, MongoDB, and Tailwind CSS. The system provides two main portals: Super Admin Portal for managing schools and users, and User Portal for school staff to access their dashboards.

## Features

### Super Admin Portal
- **Login System**: Secure authentication for super admins
- **School Management**: Register and manage multiple schools
- **User Creation**: Create accounts for 4 different roles per school:
  - School Admin
  - Super (School Super Admin)
  - Manager
  - Accountant
- **Dashboard**: Clean interface to view all registered schools

### User Portal
- **Login System**: Simple authentication for school users
- **Dashboard**: Personalized dashboard showing:
  - User's role and permissions
  - School information
  - Account status

## Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Backend**: Next.js API routes
- **Database**: MongoDB with Mongoose
- **Authentication**: Session-based authentication
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Prerequisites

- Node.js 18+ 
- MongoDB (local installation or MongoDB Atlas cloud)
- npm or yarn

### MongoDB Setup Options

#### Option 1: Local MongoDB Installation
1. Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   - Windows: MongoDB should start automatically as a service
   - macOS: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

#### Option 2: MongoDB Atlas (Cloud - Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free account and cluster
3. Get your connection string (it will look like: `mongodb+srv://username:password@cluster.mongodb.net/school-admin-portal`)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd school-admin-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   **Quick Setup (Recommended):**
   ```bash
   npm run setup-env
   ```
   This creates a `.env.local` file with default values. Update the `MONGODB_URI` with your MongoDB connection string.
   
   **Manual Setup:**
   Create a `.env.local` file in the root directory:
   
   **For Local MongoDB:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/school-admin-portal
   NEXTAUTH_SECRET=your-secret-key-here
   NEXTAUTH_URL=http://localhost:3000
   ```
   
   **For MongoDB Atlas:**
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/school-admin-portal
   NEXTAUTH_SECRET=your-secret-key-here
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Initialize the database**
   ```bash
   npm run init-db
   ```
   This creates a default super admin account:
   - Email: `admin@schoolportal.com`
   - Password: `admin123`

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

### Super Admin Portal

1. **Login**: Use the default credentials or create a new super admin
2. **Register Schools**: Click "Register New School" to add schools
3. **Manage Users**: For each school, click "Manage Users" to create user accounts
4. **Create Users**: Add users with different roles (admin, super, manager, accountant)

### User Portal

1. **Login**: Use credentials created by the super admin
2. **Dashboard**: View your role, school information, and account details

## Database Schema

### Collections

- **superAdmins**: Super admin credentials
- **schools**: School information and details
- **users**: School users with roles and permissions

### Sample Data Structure

```javascript
// Super Admin
{
  email: "admin@schoolportal.com",
  password: "hashed_password",
  createdAt: Date
}

// School
{
  name: "Example School",
  address: "123 School Street",
  contactEmail: "contact@example.com",
  contactPhone: "+1234567890",
  createdBy: ObjectId,
  createdAt: Date
}

// User
{
  email: "user@example.com",
  password: "hashed_password",
  role: "admin", // admin, super, manager, accountant
  schoolId: ObjectId,
  schoolName: "Example School",
  createdAt: Date
}
```

## API Endpoints

### Super Admin
- `POST /api/super-admin/login` - Super admin authentication
- `GET /api/super-admin/schools` - Get all schools
- `POST /api/super-admin/schools` - Create new school
- `GET /api/super-admin/users?schoolId=xxx` - Get users for a school
- `POST /api/super-admin/users` - Create new user

### User
- `POST /api/user/login` - User authentication
- `GET /api/user/profile` - Get user profile

## Project Structure

```
src/
├── app/
│   ├── super-admin/
│   │   ├── login/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── register-school/page.tsx
│   │   └── schools/[id]/manage-users/page.tsx
│   ├── user/
│   │   ├── login/page.tsx
│   │   └── dashboard/page.tsx
│   ├── api/
│   │   ├── super-admin/
│   │   └── user/
│   └── page.tsx
├── lib/
│   ├── mongodb.ts
│   └── models/
└── types/
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run setup-env` - Create .env.local file with default values
- `npm run init-db` - Initialize database with default data

### Adding New Features

1. Create new API routes in `src/app/api/`
2. Add corresponding pages in `src/app/`
3. Update database models if needed
4. Test thoroughly before deployment

## Security Notes

- Passwords are hashed using bcryptjs
- Session cookies are httpOnly and secure
- Input validation is implemented on all forms
- CORS is configured for API routes

## Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Set production environment variables**
   - Update `MONGODB_URI` to your production database
   - Set secure `NEXTAUTH_SECRET`
   - Update `NEXTAUTH_URL` to your domain

3. **Deploy to your preferred platform**
   - Vercel (recommended for Next.js)
   - Netlify
   - AWS
   - DigitalOcean

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.# admin-portal
