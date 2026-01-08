
import User from "../models/userModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import {} from 'dotenv/config';




// controller to register a new user
const userRegister = async(req, res) => {

    try{
        const{ name, email, password } = req.body;
        if(!name || !email || !password){
            return res.status(400).json({message:"All fields are required"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
   const user = await User.create({
    name,
    email,
    password:hashedPassword
  })
  await user.save();
    res.status(201).json({message:"User Registered Successfully"})
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
  
}  


// controller to login a user
const userLogin = async(req, res) => {
    try{
        const{ email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user){
            return res.status(404).json({success:false,message:"User not found"});
        }   
        const isPasswordValid = await bcrypt.compare(password, user.password); 
        if(!isPasswordValid){
            return res.status(401).json({success:false, message:"Invalid Credentials"});
        }   
        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET,{ expiresIn: '2d' });
        res.status(200).json({
            success:true,
            message:"Login Successful", 
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            }
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}

// controller to get user details
const getUserDetails=async(req,res)=>{
    try {
      const { userId } = req.params;
      
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ 
          success: false,
          error: 'User not found' 
        });
      }

      res.json({
        success: true,
        user: {
          _id: user._id,
          email: user.email,
          name: user.name
        }
      });

    } catch (error) {
      res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }
}



export default { 
    getUserDetails,
    userRegister,
    userLogin

 };