import express from 'express';
import {
  getUserWishlist,
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
} from '../controllers/wishlistController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// All wishlist routes require authentication
router.get('/', authenticateToken, getUserWishlist);
router.post('/add', authenticateToken, addToWishlist);
router.delete('/remove/:product_id', authenticateToken, removeFromWishlist);
router.get('/check/:product_id', authenticateToken, isInWishlist);

export default router;
