import express from 'express';
import {
  getAllProducts,
  getProductsByCategory,
  getProductsBySubcategory,
  
} from '../controllers/productController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllProducts);
router.get('/category/:cat_id', getProductsByCategory);
router.get('/subcategory/:subcategory_slug', getProductsBySubcategory);

export default router;
