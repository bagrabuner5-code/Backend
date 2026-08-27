import express from "express";
import mongoose from "mongoose";
import UserRoute from "./routes/userRoute.js";
import cors from "cors"

const app = express();
app.use(cors())
app.use(express.json())

app.use("/api", UserRoute)

mongoose.connect("mongodb+srv://bagrabuner5_db_user:g7LBb6mHKvidp2Sf@cluster0.ujpiqrf.mongodb.net/CLUSTER2")
.then(()=>{
    console.log("MongoDB Connected")
})
.catch((error)=>
    {
    console.log(error);
    })
    // bagrabuner5_db_user
    // g7LBb6mHKvidp2Sf


// Api
app.get("/", (req , res)=>{
    res.send("Welcome to backend")
})



// PORT
const PORT = 4000;

app.listen(PORT,()=>{
    console.log(`Server is running on PORT http://localhost:${PORT}`)
})


