import dotenv from 'dotenv'
dotenv.config();
import express from 'express'
const app=express();
import cors from 'cors'
import { connectDB } from './config/connectionDB.js';
import userRoutes from './routes/user.routes.js';
import blogRoutes from './routes/blog.routes.js';
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cors());

app.use("/images",express.static("uploads"))
app.use("/user", userRoutes);
app.use("/blog", blogRoutes);

const PORT = 4000;

app.listen(PORT,()=>{
    connectDB();
    console.log(`Server is running on port ${PORT}`)
})