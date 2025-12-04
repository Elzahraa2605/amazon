import express from 'express';
import {
  getCart,
  getOrCreateCart,
  addToCart,
  removeFromCart,
  updateCartItem,
} from '../controllers/cartController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All cart routes require authentication
router.get('/', authenticateToken, getCart);
router.post('/add', authenticateToken, addToCart);
router.delete('/remove/:product_id', authenticateToken, removeFromCart);
router.put('/update/:product_id', authenticateToken, updateCartItem);
export default router;
