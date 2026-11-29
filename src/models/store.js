import { model, Schema } from 'mongoose';
import { workingHours } from './schemas/workingHours.js';

const storeSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  address: {
    type: String,
    required: true,
    trim: true,
  },
  city: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
  },
  workingHours,
});

export const Store = model(
  'Store',
  storeSchema,
  'nearest_pharmacies',
);
