import mongoose, { Schema, Document } from 'mongoose';

export interface ICity extends Document {
  arabicName: string;
  englishSlug: string;
  description?: string;
  metaTitle?: string;
  metaDescription?: string;
  population?: number;
  region?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

const CitySchema: Schema = new Schema(
  {
    arabicName: { type: String, required: true, index: true },
    englishSlug: { type: String, required: true, unique: true, index: true },
    description: { type: String },
    metaTitle: { type: String },
    metaDescription: { type: String },
    population: { type: Number },
    region: { type: String },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number },
    },
  },
  { timestamps: true }
);

// Create the model if it doesn't exist, otherwise use the existing one
export const City = mongoose.models.City || mongoose.model<ICity>('City', CitySchema);

export default City;
