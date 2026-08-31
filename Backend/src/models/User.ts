import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  teacherId?: string;
  schoolId?: mongoose.Types.ObjectId;
  role: 'teacher' | 'admin';
  preferredLanguage: string;
  targetLanguage: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    teacherId: { type: String, index: true },
    schoolId: { type: Schema.Types.ObjectId, ref: 'School' },
    role: { type: String, enum: ['teacher', 'admin'], default: 'teacher' },
    preferredLanguage: { type: String, default: 'hi' },
    targetLanguage: { type: String, default: 'sat' },
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', UserSchema);
