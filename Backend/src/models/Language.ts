import mongoose, { Schema, Document } from 'mongoose';

export interface ILanguage extends Document {
  name: string;
  code: string;
  nativeName: string;
  supported: boolean;
  translationAvailable: boolean;
  speechRecognitionAvailable: boolean;
  textToSpeechAvailable: boolean;
  offlineAvailable: boolean;
}

const LanguageSchema = new Schema<ILanguage>(
  {
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    nativeName: { type: String, required: true },
    supported: { type: Boolean, default: false },
    translationAvailable: { type: Boolean, default: false },
    speechRecognitionAvailable: { type: Boolean, default: false },
    textToSpeechAvailable: { type: Boolean, default: false },
    offlineAvailable: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Language = mongoose.model<ILanguage>('Language', LanguageSchema);
