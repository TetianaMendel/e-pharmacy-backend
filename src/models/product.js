import { model, Schema } from 'mongoose';

const productSchema = new Schema({
  id: {
    type: String,
    required: true,
  },
  photo: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  suppliers: {
    type: String,
    required: true,
    trim: true,
  },
  stock: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  discount: {
    type: Number,
    min: 0,
    max: 100,
    default: 0,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    trim: true,
    default: '',
  },
  usage: {
    type: String,
    trim: true,
    default: '',
  },
  precautions: {
    type: String,
    trim: true,
    default: '',
  },
});

export const Product = model('Product', productSchema);
