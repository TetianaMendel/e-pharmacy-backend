import { Product } from '../models/product.js';
import createHttpError from 'http-errors';
import mongoose from 'mongoose';

export const getProducts = async (req, res, next) => {
  try {
    const { search, category, discount } = req.query;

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
    const limit = 12;
    const skip = (page - 1) * limit;

    if (!Number.isSafeInteger(skip)) {
      throw createHttpError(400, 'Page number is too large');
    }

    const filter = {};

    if (search !== undefined) {
      if (typeof search !== 'string') {
        throw createHttpError(400, 'Search must be a string');
      }

      const searchValue = search.trim();

      if (searchValue) {
        filter.name = {
          $regex: searchValue.replace(
            /[.*+?^${}()|[\]\\]/g,
            '\\$&'
          ),
          $options: 'i',
        };
      }
    }

    if (category !== undefined) {
      if (typeof category !== 'string') {
        throw createHttpError(400, 'Category must be a string');
      }

      const categoryValue = category.trim();

      if (categoryValue) {
        filter.category = categoryValue;
      }
    }

    if (discount !== undefined) {
      if (
        typeof discount !== 'string' ||
        !/^\d+$/.test(discount) ||
        Number(discount) > 100
      ) {
        throw createHttpError(
          400,
          'Discount must be an integer between 0 and 100'
        );
      }

      filter.discount = Number(discount);
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort({ _id: 1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(filter),
    ]);

    res.status(200).json({
      products,
      total,
      page,
      perPage: limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (_req, res, next) => {
  try {
    const categories = await Product.distinct('category');

    const sortedCategories = categories.sort((a, b) =>
      a.localeCompare(b)
    );

    res.status(200).json(sortedCategories);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    throw createHttpError(400, 'Invalid product ID');
  }

  const product = await Product.findById(id);

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};
