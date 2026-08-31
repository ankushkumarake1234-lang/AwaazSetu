import mongoose, { Schema, Document } from 'mongoose';

export interface ILesson extends Document {
  title: string;
  classLevel: number;
  subject: string;
  topic: string;
  language: string;
  learningOutcome: string;
  duration: number; // in minutes
  objective: string;
  teacherScript: string;
  translatedScript: string;
  activities: string[];
  examples: string[];
  practiceQuestions: string[];
  assessment: string;
  homework: string;
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const LessonSchema = new Schema<ILesson>(
  {
    title: { type: String, required: true },
    classLevel: { type: Number, required: true, index: true },
    subject: { type: String, required: true, index: true },
    topic: { type: String, required: true },
    language: { type: String, required: true },
    learningOutcome: { type: String },
    duration: { type: Number, default: 30 },
    objective: { type: String },
    teacherScript: { type: String },
    translatedScript: { type: String },
    activities: [{ type: String }],
    examples: [{ type: String }],
    practiceQuestions: [{ type: String }],
    assessment: { type: String },
    homework: { type: String },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Lesson = mongoose.model<ILesson>('Lesson', LessonSchema);
