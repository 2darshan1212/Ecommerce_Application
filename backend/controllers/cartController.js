import Cart from '../models/cartModel.js';
import Product from '../models/productModel.js';

// Add item to cart
const addToCart=async(req, res)=> {
  try {
    const { userId, productId } = req.body;
    const quantity = Number(req.body.quantity) || 1;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        error: 'User ID and Product ID are required',
      });
    }

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ product: productId, quantity });
    }

    await cart.populate('items.product');
    cart.totalAmount = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    await cart.save();

    return res.status(200).json({ success: true, cart });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

// Get cart for a user
const  getCart=async(req, res)=> {
  try {
    const { userId } = req.params;
    const cart = await Cart.findOne({ user: userId }).populate('items.product');

    if (!cart) {
      return res.status(200).json({
        success: true,
        cart: { items: [], totalAmount: 0 },
      });
    }

    return res.status(200).json({ success: true, cart });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

// Remove item from cart
const removeFromCart=async(req, res)=> {
  try {
    const { userId, productId } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        error: 'User ID and Product ID are required',
      });
    }

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        error: 'Cart not found',
      });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    );

    await cart.populate('items.product');
    cart.totalAmount = cart.items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    await cart.save();

    return res.status(200).json({ success: true, cart });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
}

export default { addToCart, getCart, removeFromCart };
