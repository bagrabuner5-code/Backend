import express from "express";
import { createUser, getAllUsers } from "../controller/userController.js";

const UserRoute = express.Router();
// user post / create
UserRoute.post("/post", createUser)
// user get/ read
UserRoute.get("/get",getAllUsers)

export default UserRoute;