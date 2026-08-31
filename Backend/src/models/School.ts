import mongoose, { Schema, Document } from 'mongoose';

export interface ISchool extends Document {
  name: string;
  district: string;
  state: string;
  schoolCode: string;
  languages: string[];
  createdAt: Date;
  updatedAt: Date;
}

const SchoolSchema = new Schema<ISchool>(
  {
    name: { type: String, required: true },
    district: { type: String, required: true },
    state: { type: String, required: true },
    schoolCode: { type: String, required: true, unique: true },
    languages: [{ type: String }],
  },
  { timestamps: true }
);

export const School = mongoose.model<ISchool>('School', SchoolSchema);
