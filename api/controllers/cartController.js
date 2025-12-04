import Cart from '../models/cart.js';
import Product from '../models/product.js';
import CartItem from '../models/cart-item.js';

// Get cart for user
export const getCart = async (req, res) => {
  try {
    const userId = req.user.user_id;

    const cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const items = await CartItem.findAll({ where: { cart_id: cart.cart_id } });
    
    // Fetch products for each cart item using item_id (which stores product_id)
    const itemsWithProducts = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findByPk(item.item_id);
        return { ...item.toJSON(), product };
      })
    );

    res.status(200).json({
      message: 'Cart fetched successfully',
      data: { cart, items: itemsWithProducts }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch cart', error: error.message });
  }
};

// Create or get cart for user
export const getOrCreateCart = async (req, res) => {
  try {
    const userId = req.user.user_id;

    let cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      cart = await Cart.create({ user_id: userId });
    }

    const items = await CartItem.findAll({ where: { cart_id: cart.cart_id } });
    
    // Fetch products for each cart item using item_id (which stores product_id)
    const itemsWithProducts = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findByPk(item.item_id);
        return { ...item.toJSON(), product };
      })
    );

    res.status(200).json({
      message: 'Cart retrieved/created successfully',
      data: { cart, items: itemsWithProducts }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get/create cart', error: error.message });
  }
};

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { product_id, quantity } = req.body;

    // Validate required fields
    if (!product_id || !quantity) {
      return res.status(400).json({ message: 'Product ID and quantity are required' });
    }

    // Optionally check product existence by product_id when provided
    if (product_id) {
      const product = await Product.findByPk(product_id);
      console.log('Product:', product);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
    }

    // Get or create cart
    let cart = await Cart.findOne({ where: { user_id: userId } });
    console.log('Cart:', cart);
    if (!cart) {
      cart = await Cart.create({ user_id: userId });
    }


    // Try to find existing cart item by item_id (schema stores product identifier in item_id)
    let cartItem = await CartItem.findOne({ where: { cart_id: cart.cart_id, item_id: product_id } });
    console.log('CartItem:', cartItem);
    if (cartItem) {
      // increment quantity
      cartItem.quantity = (cartItem.quantity || 0) + Number(quantity || 1);
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({ cart_id: cart.cart_id, item_id:product_id, quantity: Number(quantity || 1) });
    }

    // Return current items for the cart
    const items = await CartItem.findAll({ where: { cart_id: cart.cart_id } });
    
    // Fetch products for each cart item using item_id (which stores product_id)
    const itemsWithProducts = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findByPk(item.item_id);
        return { ...item.toJSON(), product };
      })
    );

    res.status(200).json({
      message: 'Product added to cart successfully',
      data: { cart_id: cart.cart_id, items: itemsWithProducts }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add to cart', error: error.message });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { product_id } = req.params;

    const cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const deleted = await CartItem.destroy({ where: { cart_id: cart.cart_id, item_id: product_id } });

    const items = await CartItem.findAll({ where: { cart_id: cart.cart_id } });
    
    // Fetch products for each cart item using item_id (which stores product_id)
    const itemsWithProducts = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findByPk(item.item_id);
        return { ...item.toJSON(), product };
      })
    );

    res.status(200).json({
      message: deleted ? 'Product removed from cart successfully' : 'Product not found in cart',
      data: { cart_id: cart.cart_id, items: itemsWithProducts }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to remove from cart', error: error.message });
  }
};

// Update cart item quantity
export const updateCartItem = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const { product_id } = req.params;
    const { quantity } = req.body;

    if (typeof quantity === 'undefined') {
      return res.status(400).json({ message: 'Quantity is required' });
    }

    const cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const cartItem = await CartItem.findOne({ where: { cart_id: cart.cart_id, item_id: product_id } });
    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    if (Number(quantity) <= 0) {
      await cartItem.destroy();
    } else {
      cartItem.quantity = Number(quantity);
      await cartItem.save();
    }

    const items = await CartItem.findAll({ where: { cart_id: cart.cart_id } });
    
    // Fetch products for each cart item using item_id (which stores product_id)
    const itemsWithProducts = await Promise.all(
      items.map(async (item) => {
        const product = await Product.findByPk(item.item_id);
        return { ...item.toJSON(), product };
      })
    );

    res.status(200).json({
      message: 'Cart item updated successfully',
      data: { cart_id: cart.cart_id, items: itemsWithProducts }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update cart item', error: error.message });
  }
};

// Clear cart
export const clearCart = async (req, res) => {
  try {
    const userId = req.user.user_id;

    const cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    await CartItem.destroy({ where: { cart_id: cart.cart_id } });

    res.status(200).json({
      message: 'Cart cleared successfully',
      data: { cart_id: cart.cart_id }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to clear cart', error: error.message });
  }
};
