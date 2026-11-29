import { Review } from '../models/review.js';

export const getCustomerReviews = async (_req, res) => {
  const reviews = await Review.find().sort({ _id: 1 });

  res.status(200).json(reviews);
};
