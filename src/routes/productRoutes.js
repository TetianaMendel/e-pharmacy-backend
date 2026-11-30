import { Router } from 'express';
import {
  getProducts,
  getCategories,
  getProductById,
} from '../controllers/productController.js';

const router = Router();

router.get('/api/products', getProducts);
router.get('/api/products/categories', getCategories);
router.get('/api/products/:id', getProductById);

export default router;
