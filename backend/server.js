import express from "express";
import mongoose from "mongoose";
import UserRoute from "./routes/userRoute.js";

const app = express();
app.use(express.json())

app.use("/api", UserRoute)

mongoose.connect("mongodb://sanaullahyousafzai01_db_user:abc%40123@ac-dus4arq-shard-00-00.48oqvdw.mongodb.net:27017,ac-dus4arq-shard-00-01.48oqvdw.mongodb.net:27017,ac-dus4arq-shard-00-02.48oqvdw.mongodb.net:27017/CRUD?ssl=true&replicaSet=atlas-8imkvd-shard-0&authSource=admin&appName=Cluster0")
.then(()=>{
    console.log("MongoDB Connected")
})
.catch((error)=>
    {
    console.log(error);
    })


// Api
app.get("/", (req , res)=>{
    res.send("Welcome to backend")
})



// PORT
const PORT = 4000;

app.listen(PORT,()=>{
    console.log(`Server is running on PORT http://localhost:${PORT}`)
})


