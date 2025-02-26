import mongoose, { Schema, Document } from 'mongoose';

export interface IPlace extends Document {
  citySlug: string;
  serviceSlug: string;
  query: string;
  results: any[];
  nextPageToken?: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
}

const PlaceSchema: Schema = new Schema(
  {
    citySlug: { type: String, required: true, index: true },
    serviceSlug: { type: String, required: true, index: true },
    query: { type: String, required: true },
    results: { type: Array, required: true },
    nextPageToken: { type: String },
    status: { type: String, required: true },
    expiresAt: { 
      type: Date, 
      default: () => new Date(Date.now() + 180 * 24 * 60 * 60 * 1000), // 180 days from now
      index: true 
    },
  },
  { 
    timestamps: true,
    // Create a compound index on citySlug and serviceSlug for faster queries
    indexes: [
      { fields: { citySlug: 1, serviceSlug: 1 }, options: { unique: true } }
    ]
  }
);

// Create the model if it doesn't exist, otherwise use the existing one
export const Place = mongoose.models.Place || mongoose.model<IPlace>('Place', PlaceSchema);

export default Place;
