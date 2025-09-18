import mongoose, { Document, Schema } from 'mongoose';

export interface ISuperAdmin extends Document {
  email: string;
  password: string;
  createdAt: Date;
}

const SuperAdminSchema: Schema = new Schema({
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

export default mongoose.models.SuperAdmin || mongoose.model<ISuperAdmin>('SuperAdmin', SuperAdminSchema);

