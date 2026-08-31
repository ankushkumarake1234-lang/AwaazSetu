import mongoose, { Schema, Document } from 'mongoose';

export interface ICurriculum extends Document {
  classLevel: number;
  subject: string;
  topic: string;
  learningOutcome: string;
  lessonContent: string;
  activities: string[];
  assessment: string;
  language: string;
  version: string;
}

const CurriculumSchema = new Schema<ICurriculum>(
  {
    classLevel: { type: Number, required: true, index: true },
    subject: { type: String, required: true, index: true },
    topic: { type: String, required: true },
    learningOutcome: { type: String },
    lessonContent: { type: String },
    activities: [{ type: String }],
    assessment: { type: String },
    language: { type: String, required: true },
    version: { type: String, default: '1.0' },
  },
  { timestamps: true }
);

export const Curriculum = mongoose.model<ICurriculum>('Curriculum', CurriculumSchema);
