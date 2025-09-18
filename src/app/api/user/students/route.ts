import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Student from '@/lib/models/Student';
import User from '@/lib/models/User';

// GET - Fetch all students for the user's school
export async function GET(request: NextRequest) {
  try {
    // Get user session
    const sessionCookie = request.cookies.get('user-session');
    
    if (!sessionCookie) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const sessionData = JSON.parse(sessionCookie.value);
    
    await connectDB();

    // Verify user exists and get school info
    const user = await User.findById(sessionData.id);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Fetch students for this school
    const students = await Student.find({ schoolId: user.schoolId })
      .sort({ createdAt: -1 })
      .populate('createdBy', 'email role');

    return NextResponse.json({
      students,
      count: students.length
    });

  } catch (error) {
    console.error('Error fetching students:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Create a new student
export async function POST(request: NextRequest) {
  try {
    // Get user session
    const sessionCookie = request.cookies.get('user-session');
    
    if (!sessionCookie) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const sessionData = JSON.parse(sessionCookie.value);
    const body = await request.json();

    console.log('Creating student with data:', JSON.stringify(body, null, 2));

    await connectDB();

    // Verify user exists and get school info
    const user = await User.findById(sessionData.id);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Create new student
    const studentData = {
      ...body,
      schoolId: user.schoolId,
      schoolName: user.schoolName,
      createdBy: user._id,
    };

    console.log('Student data being saved:', JSON.stringify(studentData, null, 2));

    // Ensure studentId is generated if not present
    if (!studentData.studentId) {
      const year = new Date().getFullYear();
      const count = await Student.countDocuments({ 
        studentId: { $regex: `^STU${year}` } 
      });
      studentData.studentId = `STU${year}${String(count + 1).padStart(4, '0')}`;
      console.log('Generated studentId in API:', studentData.studentId);
    }

    const student = new Student(studentData);

    await student.save();

    return NextResponse.json({
      message: 'Student created successfully',
      student
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating student:', error);
    
    if (error instanceof Error && 'code' in error && (error as { code: number }).code === 11000) {
      return NextResponse.json(
        { error: 'Student with this email already exists' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
