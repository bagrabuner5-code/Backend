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
        res.status(200).json({messaeg:"User Created Successfully!", saveUser})
      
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

// Get element  by id

export const getUserById = async (req, res) =>{
    try {    
            const userId = req.params.id;
                const user = await User.findById(userId);
        if(!user){
            return res.status(404).json({mesggae:"User Not found"})
             
        } 
        return res.status(200).json({mesggae:"User fetch successfully!", user})
    
    } catch (error) {
        res.status(500).json({mesagge:error.message})
    }
}

// Update user 

export const  updateUser = async (req, res)=>{
    try {
        const userId = req.params.id;
        const user = await  User.findById(userId)
        if(!user){
            return res.status(404).json({
             
                message: "user not found" ,
              

            })
        }
        const update = await User.findByIdAndUpdate(userId, req.body, {new : true});
        res.status(200).json({
          
            message : "User Updated successfully",
            update,
        })
    } catch (error) {
        return res.status(500).json({
          
            message : "Something wrong in server",
           messageError : error.messageError
        })
        
    }
}

// User Delete 
export const userDelete = async (req, res)=>{
    try {
        const userId = req.params.id;
        const user = await User.findById(userId)
        if(!user){
            return res.status(404).json({
                message : "User not found"
            })
            const deleteUser = await user.findByIdAndDelete(userId)
            res.status(200).json({
                message : "User deleted Successfully"
            })
        }
    } catch (error) {
        
    }
}