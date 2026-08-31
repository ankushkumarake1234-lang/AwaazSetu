import mongoose, { Schema, Document } from 'mongoose';

export interface IWorksheetQuestion {
  type: string;
  questionTextHindi: string;
  questionTextTarget: string;
  options: string[];
  correctAnswer: string;
  image?: string;
  explanation?: string;
}

export interface IWorksheet extends Document {
  title: string;
  classLevel: number;
  subject: string;
  topic: string;
  language: string;
  difficulty: string;
  questions: IWorksheetQuestion[];
  answerKey: any; // Can be a structured map if needed
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const WorksheetQuestionSchema = new Schema<IWorksheetQuestion>({
  type: { type: String, required: true },
  questionTextHindi: { type: String, required: true },
  questionTextTarget: { type: String, required: true },
  options: [{ type: String }],
  correctAnswer: { type: String, required: true },
  image: { type: String },
  explanation: { type: String },
});

const WorksheetSchema = new Schema<IWorksheet>(
  {
    title: { type: String, required: true },
    classLevel: { type: Number, required: true, index: true },
    subject: { type: String, required: true },
    topic: { type: String, required: true },
    language: { type: String, required: true },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    questions: [WorksheetQuestionSchema],
    answerKey: { type: Schema.Types.Mixed },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Worksheet = mongoose.model<IWorksheet>('Worksheet', WorksheetSchema);
