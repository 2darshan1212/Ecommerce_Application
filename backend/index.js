import express from "express";
import cors from "cors";
import cartRoutes from "./routes/cartRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import Stripe from "stripe";
import connectDB from "./config/db.js";
import {} from 'dotenv/config';

// Default environment variables if not set
if (!process.env.JWT_SECRET) {
    process.env.JWT_SECRET = 'default_jwt_secret_key_for_dev';
    console.log('Warning: Using default JWT_SECRET. Set JWT_SECRET in .env for production.');
}

if (!process.env.MONGO_URL) {
    process.env.MONGO_URL = 'mongodb://localhost:27017/darshan_ecommerce';
}

// initialize stripe (optional for basic functionality)
let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
} else {
    console.log('Warning: STRIPE_SECRET_KEY not set. Payment features will be limited.');
}

// initialize express app
const app = express();
const PORT = process.env.PORT || 3000;

// connect to database
connectDB();

// middlewares
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));




app.get('/',(req,res)=>{
    return res.json({
        message:"server running successfully"
    })
})

app.use('/api/cart',cartRoutes);
app.use('/api/order',orderRoutes);
app.use('/api/payment',paymentRoutes);
app.use('/api/users',userRoutes);
app.use('/api/products',productRoutes);

app.listen(PORT, () => {
    console.log(`server is running on port http://localhost:${PORT}`);
});
