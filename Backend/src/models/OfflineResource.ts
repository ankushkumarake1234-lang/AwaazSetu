import mongoose, { Schema, Document } from 'mongoose';

export interface IOfflineResource extends Document {
  type: 'lesson' | 'worksheet' | 'flashcard' | 'translation' | 'audio' | 'curriculum';
  resourceId: string;
  language: string;
  version: string;
  size: number;
  checksum: string;
  downloadable: boolean;
  requiredForOffline: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const OfflineResourceSchema = new Schema<IOfflineResource>(
  {
    type: { 
      type: String, 
      enum: ['lesson', 'worksheet', 'flashcard', 'translation', 'audio', 'curriculum'],
      required: true,
      index: true
    },
    resourceId: { type: String, required: true, index: true },
    language: { type: String, required: true },
    version: { type: String, required: true },
    size: { type: Number, required: true },
    checksum: { type: String, required: true },
    downloadable: { type: Boolean, default: true },
    requiredForOffline: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const OfflineResource = mongoose.model<IOfflineResource>('OfflineResource', OfflineResourceSchema);
