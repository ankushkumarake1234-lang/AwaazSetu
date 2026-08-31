import mongoose, { Schema, Document } from 'mongoose';

export interface IFlashcardItem {
  image?: string;
  HindiText: string;
  targetText: string;
  pronunciation?: string;
  audioUrl?: string;
}

export interface IFlashcard extends Document {
  title: string;
  category: string;
  language: string;
  cards: IFlashcardItem[];
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const FlashcardItemSchema = new Schema<IFlashcardItem>({
  image: { type: String },
  HindiText: { type: String, required: true },
  targetText: { type: String, required: true },
  pronunciation: { type: String },
  audioUrl: { type: String },
});

const FlashcardSchema = new Schema<IFlashcard>(
  {
    title: { type: String, required: true },
    category: { type: String, required: true, index: true },
    language: { type: String, required: true },
    cards: [FlashcardItemSchema],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Flashcard = mongoose.model<IFlashcard>('Flashcard', FlashcardSchema);
