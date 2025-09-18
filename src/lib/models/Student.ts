import mongoose, { Document, Schema } from 'mongoose';

export interface IStudent extends Document {
  studentId: string; // Auto-generated unique student ID
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  emergencyContact?: {
    name?: string;
    relationship?: string;
    phone?: string;
    email?: string;
  };
  academicInfo: {
    grade: string;
    class: string;
    section?: string;
    rollNumber: string;
    admissionDate?: Date;
    academicYear?: string;
  };
  schoolId: mongoose.Types.ObjectId;
  schoolName: string;
  parentInfo: {
    fatherName: string;
    motherName: string;
    fatherOccupation?: string;
    fatherPhone?: string;
    motherOccupation?: string;
    motherPhone?: string;
  };
  medicalInfo?: {
    bloodGroup?: string;
    allergies?: string;
    medicalConditions?: string;
    medications?: string;
  };
  status: 'active' | 'inactive' | 'graduated' | 'transferred';
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const StudentSchema: Schema = new Schema({
  studentId: {
    type: String,
    unique: true,
  },
  firstName: {
    type: String,
    required: true,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
    trim: true,
  },
  dateOfBirth: {
    type: Date,
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    default: 'male',
  },
  address: {
    street: {
      type: String,
    },
    city: {
      type: String,
    },
    state: {
      type: String,
    },
    zipCode: {
      type: String,
    },
    country: {
      type: String,
      default: 'India',
    },
  },
  emergencyContact: {
    name: {
      type: String,
    },
    relationship: {
      type: String,
    },
    phone: {
      type: String,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
  },
  academicInfo: {
    grade: {
      type: String,
      required: true,
    },
    class: {
      type: String,
      required: true,
    },
    section: {
      type: String,
    },
    rollNumber: {
      type: String,
      required: true,
    },
    admissionDate: {
      type: Date,
      default: Date.now,
    },
    academicYear: {
      type: String,
      default: new Date().getFullYear().toString(),
    },
  },
  schoolId: {
    type: Schema.Types.ObjectId,
    ref: 'School',
    required: true,
  },
  schoolName: {
    type: String,
    required: true,
  },
  parentInfo: {
    fatherName: {
      type: String,
      required: true,
    },
    fatherOccupation: {
      type: String,
    },
    fatherPhone: {
      type: String,
    },
    motherName: {
      type: String,
      required: true,
    },
    motherOccupation: {
      type: String,
    },
    motherPhone: {
      type: String,
    },
  },
  medicalInfo: {
    bloodGroup: {
      type: String,
    },
    allergies: {
      type: String,
    },
    medicalConditions: {
      type: String,
    },
    medications: {
      type: String,
    },
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'graduated', 'transferred'],
    default: 'active',
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
});

// Generate unique student ID before saving
StudentSchema.pre('save', async function(next) {
  if (this.isNew && !this.studentId) {
    try {
      const year = new Date().getFullYear();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const count = await (this.constructor as any).countDocuments({ 
        studentId: { $regex: `^STU${year}` } 
      });
      this.studentId = `STU${year}${String(count + 1).padStart(4, '0')}`;
      console.log('Generated studentId:', this.studentId);
    } catch (error) {
      console.error('Error generating studentId:', error);
      // Fallback to timestamp-based ID
      this.studentId = `STU${Date.now()}`;
    }
  }
  next();
});

// Clear the model cache to ensure fresh schema
if (mongoose.models.Student) {
  delete mongoose.models.Student;
}

export default mongoose.model<IStudent>('Student', StudentSchema);