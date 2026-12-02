import { model, Schema } from 'mongoose';

const productReviewSchema = new Schema(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    testimonial: {
      type: String,
      required: true,
      trim: true,
    },
    photo: {
      type: String,
      required: true,
      trim: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
  },
  {
    timestamps: true,
  }
);

productReviewSchema.index({
  productId: 1,
  createdAt: -1,
  _id: -1,
});

export const ProductReview = model(
  'ProductReview',
  productReviewSchema
);
