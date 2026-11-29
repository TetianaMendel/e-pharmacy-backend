import { Schema } from 'mongoose';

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

export const workingHours = {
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
};
