import User from "../model/userModel.js";

export const createUser = async (req , res) =>{
    try {
        
        const NewUser  = new User(req.body)
        
        const {email} = NewUser;

        const emailExist = await User.findOne({email})
       
        if(emailExist){
           return res.status(400).json({message:"User Already Exist"})
        }

        const saveUser = await NewUser.save();
        res.status(200).json({messaeg:"User Created Sucessfully!", saveUser})
      
    } 
    catch (error) {
        res.status(500).json({message : error.message})
        
    }
}

// get users from database
export const getAllUsers = async (req , res)=>{
    try {
        const Userdata = await User.find();
        if(!Userdata){
            return res.status(500).json({mesggae:"User Not found"})
        }
        res.status(200).json({mesggae:"User fetch sccessfully!",Userdata})
        
    } 
    catch (error) {
        res.status(500).json({mesagge:error.message})
        
    }
}