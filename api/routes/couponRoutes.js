import express from 'express';
import {
  applyCoupon,
    
} from '../controllers/couponController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply coupon (public - users can apply any valid coupon)
router.post('/apply', applyCoupon);

// Get active coupons (public - for display on frontend)

export default router;
