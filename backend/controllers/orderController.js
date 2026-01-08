import Order from '../models/orderModel.js';
import Cart from '../models/cartModel.js';
import User from '../models/userModel.js';

//create a new order
const  createOrder=async(req,res)=>{
    try {
      const { userId, email, items, totalAmount } = req.body;

      if (!userId || !email) {
        return res.status(400).json({ 
          success: false,
          error: 'User ID and email are required' 
        });
      }

      const user  = await User.findById(userId)

      if (!user) {
        return res.status(400).json({ 
          success: false,
          error: "User does not exists" 
        });
      }
      const cart = await Cart.findOne({ user: userId }).populate('items.product');
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ 
          success: false,
          error: 'Cart is empty' 
        });
      }

      const orderItems = cart.items.map(item => ({
        product: item.product._id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price
      }));

      const order = new Order({
        user: userId,
        items: orderItems,
        totalAmount: cart.totalAmount,
        email: email,
        status: 'pending',
        paymentStatus: 'pending'
      });

      await order.save();

      cart.items = [];
      cart.totalAmount = 0;
      await cart.save();

      res.json({ 
        success: true, 
        name: user.name,
        email: email,
        order: order,
        message: 'Order created successfully' 
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
  }


  //get orders for a user
const getUserOrders=async(req,res)=>{
    try {
      const { userId } = req.params;

      const orders = await Order.find({ user: userId })
        .populate('items.product')
        .sort({ createdAt: -1 });

      res.json({
        success: true,
        orders: orders
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
  }

  //get order by id
const getOrderById=async(req,res)=>{
    try {
      const { orderId } = req.params;

      const order = await Order.findById(orderId)
        .populate('user')
        .populate('items.product');
      
      if (!order) {
        return res.status(404).json({ 
          success: false,
          error: 'Order not found' 
        });
      }

      res.json({
        success: true,
        order: order
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
  }

//update order status
const updateOrderStatus=async(req,res)=>{
    try {
      const { orderId } = req.params;
      const { status } = req.body;

      const order = await Order.findById(orderId);
      if (!order) {
        return res.status(404).json({ 
          success: false,
          error: 'Order not found' 
        });
      }

      order.status = status;
      await order.save();

      res.json({
        success: true,
        order: order,
        message: 'Order status updated successfully'
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
  }


export default {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrderStatus
};