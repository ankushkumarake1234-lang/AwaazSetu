import mongoose, { Schema, Document } from 'mongoose';

export interface IAssessmentQuestion {
  question: string;
  targetLanguageQuestion: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface IAssessment extends Document {
  title: string;
  classLevel: number;
  subject: string;
  learningOutcome: string;
  language: string;
  questions: IAssessmentQuestion[];
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AssessmentQuestionSchema = new Schema<IAssessmentQuestion>({
  question: { type: String, required: true },
  targetLanguageQuestion: { type: String, required: true },
  options: [{ type: String }],
  correctAnswer: { type: String, required: true },
  explanation: { type: String },
});

const AssessmentSchema = new Schema<IAssessment>(
  {
    title: { type: String, required: true },
    classLevel: { type: Number, required: true, index: true },
    subject: { type: String, required: true },
    learningOutcome: { type: String },
    language: { type: String, required: true },
    questions: [AssessmentQuestionSchema],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Assessment = mongoose.model<IAssessment>('Assessment', AssessmentSchema);
