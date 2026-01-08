import express from 'express';
import productController from '../controllers/productController.js';


const router = express.Router();


router.get('/get-all-products',productController.getAllProducts);

router.post('/sample-products',productController.createSampleProducts);

router.post('/:productId',productController.getProductById);

export default router;