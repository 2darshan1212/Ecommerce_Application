import express from 'express';
import orderController from '../controllers/orderController.js';


const router = express.Router();


router.post('/create', orderController.createOrder);

router.get('/user/:userId',orderController.getUserOrders);

router.get('/:orderId',orderController.getOrderById);

export default router;
