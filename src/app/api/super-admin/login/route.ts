import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import SuperAdmin from '@/lib/models/SuperAdmin';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    console.log('Login attempt for:', email);

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    console.log('Connecting to database...');
    await connectDB();
    console.log('Database connected');

    const superAdmin = await SuperAdmin.findOne({ email: email.toLowerCase() });
    console.log('Super admin found:', !!superAdmin);

    if (!superAdmin) {
      console.log('No super admin found for email:', email);
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, superAdmin.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Create a simple session response
    const response = NextResponse.json(
      { 
        message: 'Login successful',
        user: {
          id: superAdmin._id,
          email: superAdmin.email,
          type: 'super-admin'
        }
      },
      { status: 200 }
    );

    // Set a simple session cookie
    response.cookies.set('super-admin-session', JSON.stringify({
      id: superAdmin._id,
      email: superAdmin.email,
      type: 'super-admin'
    }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
