import mongoose, { Schema, Document } from 'mongoose';

export interface ITranslation extends Document {
  sourceLanguage: string;
  targetLanguage: string;
  sourceText: string;
  translatedText: string;
  category?: string;
  educationalContext?: string;
  source: string;
  confidence: number;
  validated: boolean;
  createdAt: Date;
}

const TranslationSchema = new Schema<ITranslation>(
  {
    sourceLanguage: { type: String, required: true, index: true },
    targetLanguage: { type: String, required: true, index: true },
    sourceText: { type: String, required: true },
    translatedText: { type: String, required: true },
    category: { type: String, index: true },
    educationalContext: { type: String },
    source: { type: String, required: true },
    confidence: { type: Number, default: 0 },
    validated: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Translation = mongoose.model<ITranslation>('Translation', TranslationSchema);
