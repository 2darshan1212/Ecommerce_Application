import mongoose from 'mongoose';

const orderSchema = mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    items:[{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product'
        },
        name:String,
        quantity:Number,
        price:Number
    }],
    totalAmount: Number,
    status:{
        type:String,
        default:'pending'
    },
    paymentStatus:{
        type:String,
        default:'pending'
    },
    email:String,
    stripePaymentIntentId:String,
    
},{    timestamps:true});

export default  mongoose.model('Order',orderSchema);