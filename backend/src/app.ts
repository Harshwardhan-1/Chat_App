import express  , {Request , Response} from "express";
import cors from 'cors';
import http from 'http';
import { setUpSocket } from "./socket/socket";
import dotenv from 'dotenv';
import mongoose from 'mongoose';
dotenv.config();

const app = express();
const server=http.createServer(app);


app.use(express.json());
app.use(express.urlencoded({extended:true}));
import cookieParser from 'cookie-parser';
app.use(cookieParser());
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true,
})); 
import userRouter from "./Routes/userRoutes";
app.get("/",(req : Request,res:Response)=>{
  res.send("hii harsh here")
})

mongoose.connect(process.env.MONGO_URL!)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

app.use("/api/all",userRouter);
setUpSocket(server);

const PORT=process.env.PORT || 3000;
server.listen(PORT,()=>{
  console.log(`Server is listening to http://localhost:${PORT}`)
})

export default app;  