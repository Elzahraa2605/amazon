import Coupon from '../models/coupon.js';

// Validate and apply coupon
export const applyCoupon = async (req, res) => {
  try {
    const { code } = req.body;

    // Validate required fields
    if (!code) {
      return res.status(400).json({ message: 'Coupon code is required' });
    }

    // Find coupon by code
    const coupon = await Coupon.findOne({ where: { code: code.toUpperCase() } });

    if (!coupon) {
      return res.status(404).json({ message: 'Coupon code not found' });
    }

    // Check if coupon is active
    if (!coupon.is_active) {
      return res.status(400).json({ message: 'This coupon is no longer active' });
    }

    // Check if coupon has expired
    if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) {
      return res.status(400).json({ message: 'This coupon has expired' });
    }

    // Return coupon details
    res.status(200).json({
      message: 'Coupon applied successfully',
      data: {
        coupon_id: coupon.coupon_id,
        code: coupon.code,
        discount_percent: coupon.discount_percent
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to apply coupon', error: error.message });
  }
};




