import mongoose, { Schema, Document } from 'mongoose';

export interface IService extends Document {
  arabicName: string;
  englishSlug: string;
  description?: string;
  metaTitle?: string;
  metaDescription?: string;
  category?: string;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema: Schema = new Schema(
  {
    arabicName: { type: String, required: true, index: true },
    englishSlug: { type: String, required: true, unique: true, index: true },
    description: { type: String },
    metaTitle: { type: String },
    metaDescription: { type: String },
    category: { type: String },
    icon: { type: String },
  },
  { timestamps: true }
);

// Create the model if it doesn't exist, otherwise use the existing one
export const Service = mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);

export default Service;
