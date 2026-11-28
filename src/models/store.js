
import { model, Schema } from 'mongoose';

const workingDaySchema = new Schema(
  {
    open: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):[0-5]\d$/,
    },
    close: {
      type: String,
      required: true,
      match: /^([01]\d|2[0-3]):[0-5]\d$/,
    },
  },
  {
    _id: false,
  },
);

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
  workingHours: {
    monday: {
      type: workingDaySchema,
      default: null,
    },
    tuesday: {
      type: workingDaySchema,
      default: null,
    },
    wednesday: {
      type: workingDaySchema,
      default: null,
    },
    thursday: {
      type: workingDaySchema,
      default: null,
    },
    friday: {
      type: workingDaySchema,
      default: null,
    },
    saturday: {
      type: workingDaySchema,
      default: null,
    },
    sunday: {
      type: workingDaySchema,
      default: null,
    },
  },
});

export const Store = model(
  'Store',
  storeSchema,
  'nearest_pharmacies',
);
