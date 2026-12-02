import mongoose from 'mongoose';
import createHttpError from 'http-errors';
import { Product } from '../models/product.js';
import { ProductReview } from '../models/productReview.js';

export const getProductReviews = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      throw createHttpError(400, 'Invalid product ID');
    }

    const productExists = await Product.exists({ _id: id });

    if (!productExists) {
      throw createHttpError(404, 'Product not found');
    }

    const pageParam = req.query.page ?? '1';

    if (
      typeof pageParam !== 'string' ||
      !/^\d+$/.test(pageParam) ||
      !Number.isSafeInteger(Number(pageParam)) ||
      Number(pageParam) < 1
    ) {
      throw createHttpError(400, 'Page must be a positive integer');
    }

    const page = Number(pageParam);
    const limit = 3;
    const skip = (page - 1) * limit;

    if (!Number.isSafeInteger(skip)) {
      throw createHttpError(400, 'Page number is too large');
    }

    const productId = new mongoose.Types.ObjectId(id);
    const filter = { productId };

    const [reviews, total, ratingResult] = await Promise.all([
      ProductReview.find(filter)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit),

      ProductReview.countDocuments(filter),

      ProductReview.aggregate([
        { $match: filter },
        {
          $group: {
            _id: null,
            averageRating: { $avg: '$rating' },
          },
        },
      ]),
    ]);

    const averageRating = ratingResult.length
      ? Number(ratingResult[0].averageRating.toFixed(1))
      : null;

    res.status(200).json({
      reviews,
      total,
      page,
      perPage: limit,
      totalPages: Math.ceil(total / limit),
      averageRating,
    });
  } catch (error) {
    next(error);
  }
};
