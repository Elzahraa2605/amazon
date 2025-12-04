import Wishlist from '../models/wishlist.js';
import WishlistItem from '../models/wishlist-Item.js';
import Product from '../models/product.js';

// Get user's wishlist with items
export const getUserWishlist = async (req, res) => {
  try {
    const userId = req.user.user_id;

    const wishlist = await Wishlist.findOne({ where: { user_id: userId } });
    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    // Fetch wishlist items with product details
    const items = await WishlistItem.findAll({
      where: { wishlist_id: wishlist.wishlist_id },
      include: [{
        model: Product,
        as: 'Product',
        attributes: ['product_id', 'name', 'base_price', 'slug', 'short_desc']
      }],
      attributes: ['item_id', 'wishlist_id', 'product_id', 'added_at']
    });

    res.status(200).json({
      message: 'Wishlist fetched successfully',
      data: {
        wishlist_id: wishlist.wishlist_id,
        user_id: wishlist.user_id,
        name: wishlist.name,
        is_public: wishlist.is_public,
        items: items
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch wishlist', error: error.message });
  }
};


// Add product to wishlist
export const addToWishlist = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { product_id } = req.body;

    if (!product_id) {
      return res.status(400).json({ message: 'Product ID is required' });
    }

    // Check if product exists
    const product = await Product.findByPk(product_id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Get or create wishlist
    let wishlist = await Wishlist.findOne({ where: { user_id: userId } });
    if (!wishlist) {
      wishlist = await Wishlist.create({
        user_id: userId,
        name: 'My Wishlist',
        is_public: false
      });
    }

    // Check if product already in wishlist
    const existingItem = await WishlistItem.findOne({
      where: { wishlist_id: wishlist.wishlist_id, product_id }
    });

    if (existingItem) {
      return res.status(400).json({ message: 'Product already in wishlist' });
    }

    // Add product to wishlist_item table
    const item = await WishlistItem.create({
      wishlist_id: wishlist.wishlist_id,
      product_id
    });

    // Return item with product details
    const itemWithProduct = await WishlistItem.findByPk(item.item_id, {
      include: [{
        model: Product,
        as: 'Product',
        attributes: ['product_id', 'name', 'base_price', 'slug', 'short_desc']
      }]
    });

    res.status(201).json({
      message: 'Product added to wishlist successfully',
      data: itemWithProduct
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add to wishlist', error: error.message });
  }
};

// Remove product from wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { product_id } = req.params;

    const wishlist = await Wishlist.findOne({ where: { user_id: userId } });
    if (!wishlist) {
      return res.status(404).json({ message: 'Wishlist not found' });
    }

    // Remove product from wishlist_item table
    const result = await WishlistItem.destroy({
      where: { wishlist_id: wishlist.wishlist_id, product_id }
    });

    if (result === 0) {
      return res.status(404).json({ message: 'Product not found in wishlist' });
    }

    res.status(200).json({
      message: 'Product removed from wishlist successfully',
      data: { wishlist_id: wishlist.wishlist_id, product_id }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove from wishlist', error: error.message });
  }
};

// Check if product is in wishlist
export const isInWishlist = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { product_id } = req.params;

    const wishlist = await Wishlist.findOne({ where: { user_id: userId } });
    if (!wishlist) {
      return res.status(200).json({ isInWishlist: false });
    }

    // Check if product is in wishlist_item table
    const item = await WishlistItem.findOne({
      where: { wishlist_id: wishlist.wishlist_id, product_id }
    });

    res.status(200).json({
      isInWishlist: !!item,
      product_id
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to check wishlist', error: error.message });
  }
};


