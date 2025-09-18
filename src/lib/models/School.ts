import mongoose, { Document, Schema } from 'mongoose';

export interface ISchool extends Document {
  name: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
}

const SchoolSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  contactEmail: {
    type: String,
    required: true,
    lowercase: true,
  },
  contactPhone: {
    type: String,
    required: true,
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'SuperAdmin',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.School || mongoose.model<ISchool>('School', SchoolSchema);
