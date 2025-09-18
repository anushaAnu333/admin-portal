import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import School from '@/lib/models/School';
import SuperAdmin from '@/lib/models/SuperAdmin';

// GET all schools
export async function GET() {
  try {
    await connectDB();

    const schools = await School.find()
      .populate('createdBy', 'email')
      .sort({ createdAt: -1 });

    return NextResponse.json({ schools }, { status: 200 });
  } catch (error) {
    console.error('Error fetching schools:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create new school
export async function POST(request: NextRequest) {
  try {
    const { name, address, contactEmail, contactPhone, createdBy } = await request.json();

    if (!name || !address || !contactEmail || !contactPhone || !createdBy) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    await connectDB();

    // Verify the super admin exists
    const superAdmin = await SuperAdmin.findById(createdBy);
    if (!superAdmin) {
      return NextResponse.json(
        { error: 'Super admin not found' },
        { status: 404 }
      );
    }

    const school = new School({
      name,
      address,
      contactEmail: contactEmail.toLowerCase(),
      contactPhone,
      createdBy,
    });

    await school.save();

    return NextResponse.json(
      { 
        message: 'School created successfully',
        school: {
          id: school._id,
          name: school.name,
          address: school.address,
          contactEmail: school.contactEmail,
          contactPhone: school.contactPhone,
          createdAt: school.createdAt
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating school:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

