import mongoose from 'mongoose';

const productSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        
    },
    description:{
        type: String,
        default: "This is a great product"

    },
    price:{
        type: Number,
        required: true,
    },
    image:{
        type: String,
        required: true,
    },
    stock:{
        type: Number,
        default: 10
    }
})
export default mongoose.model('Product', productSchema);