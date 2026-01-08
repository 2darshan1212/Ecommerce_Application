import Product from "../models/productModel.js";



// controller to get all products with pagination
const getAllProducts = async(req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 8;
      const skip = (page - 1) * limit;
      const search = req.query.search || '';
      const sortBy = req.query.sortBy || 'createdAt';
      const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;

      // Build search query
      const query = search 
        ? { name: { $regex: search, $options: 'i' } }
        : {};

      // Get total count for pagination
      const totalProducts = await Product.countDocuments(query);
      const totalPages = Math.ceil(totalProducts / limit);

      // Get paginated products
      const products = await Product.find(query)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit);
      
      res.json({
        success: true,
        products: products,
        pagination: {
          currentPage: page,
          totalPages: totalPages,
          totalProducts: totalProducts,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1,
          limit: limit
        }
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
}

// controller to get product a specific product by id
const getProductById=async(req,res)=>{
    try {
      const { productId } = req.params;
      
      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ 
          success: false,
          error: 'Product not found' 
        });
      }

      res.json({
        success: true,
        product: product
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
}

// controller to create sample products

const createSampleProducts = async(req, res) => {
    try {
      // Clear existing products first
      await Product.deleteMany({});

      const sampleProducts = [
        {
          name: "Wireless Bluetooth Mouse",
          description: "Ergonomic wireless mouse with precision tracking and long battery life",
          price: 899,
          image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
          stock: 50
        },
        {
          name: "Mechanical Gaming Keyboard",
          description: "RGB backlit mechanical keyboard with blue switches for tactile feedback",
          price: 2499,
          image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=300&fit=crop",
          stock: 30
        },
        {
          name: "Aluminum Laptop Stand",
          description: "Premium aluminum stand for better ergonomics and cooling",
          price: 1299,
          image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop",
          stock: 20
        },
        {
          name: "USB-C Multiport Hub",
          description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader",
          price: 1999,
          image: "https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=400&h=300&fit=crop",
          stock: 15
        },
        {
          name: "Noise Cancelling Headphones",
          description: "Premium wireless headphones with active noise cancellation",
          price: 4999,
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
          stock: 25
        },
        {
          name: "4K Webcam",
          description: "Ultra HD webcam with auto-focus and built-in microphone",
          price: 3499,
          image: "https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400&h=300&fit=crop",
          stock: 40
        },
        {
          name: "Wireless Charging Pad",
          description: "Fast wireless charger compatible with all Qi-enabled devices",
          price: 799,
          image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=400&h=300&fit=crop",
          stock: 60
        },
        {
          name: "Portable SSD 1TB",
          description: "High-speed portable SSD with USB 3.2 for fast file transfers",
          price: 5999,
          image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=300&fit=crop",
          stock: 35
        },
        {
          name: "Smart Watch Pro",
          description: "Feature-rich smartwatch with fitness tracking and notifications",
          price: 7999,
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
          stock: 20
        },
        {
          name: "Bluetooth Speaker",
          description: "Portable waterproof speaker with 360° sound and 12hr battery",
          price: 2999,
          image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",
          stock: 45
        },
        {
          name: "LED Desk Lamp",
          description: "Adjustable LED lamp with multiple brightness levels and USB charging port",
          price: 1499,
          image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
          stock: 55
        },
        {
          name: "Ergonomic Office Chair",
          description: "Premium mesh office chair with lumbar support and adjustable armrests",
          price: 12999,
          image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400&h=300&fit=crop",
          stock: 10
        },
        {
          name: "Monitor Arm Mount",
          description: "Adjustable single monitor arm for screens up to 32 inches",
          price: 2299,
          image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400&h=300&fit=crop",
          stock: 30
        },
        {
          name: "Wireless Earbuds",
          description: "True wireless earbuds with touch controls and charging case",
          price: 3999,
          image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop",
          stock: 50
        },
        {
          name: "Gaming Mouse Pad XL",
          description: "Extended mouse pad with RGB edge lighting and smooth surface",
          price: 999,
          image: "https://images.unsplash.com/photo-1629429407756-446d66f5b24f?w=400&h=300&fit=crop",
          stock: 70
        },
        {
          name: "Laptop Backpack",
          description: "Water-resistant backpack with padded laptop compartment and USB port",
          price: 1799,
          image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
          stock: 40
        }
      ];

      const products = await Product.insertMany(sampleProducts);

      res.status(201).json({
        success: true,
        message: `${products.length} sample products created`,
        products: products
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  }


export default { 
    
    getProductById,
    getAllProducts,
    createSampleProducts
}