import express from "express";
import { createUser, getAllUsers, getUserById, updateUser, userDelete } from "../controller/userController.js";

const UserRoute = express.Router();
// user post / create
UserRoute.post("/post", createUser)
// user get/ read
UserRoute.get("/get",getAllUsers)
//   get user by id 

UserRoute.get("/user/:id",getUserById)

// Update 
UserRoute.put("/update/:id",updateUser)


// delete 
UserRoute.delete("/delete/:id",userDelete)

export default UserRoute;  