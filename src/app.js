import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";



const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials:true
}))

//data from any form or something
app.use(express.json({limit:"16kb"}))

app.use(express.urlencoded({extended:true,limit:"16kb"}))

app.use(express.static("public"))

app.use(cookieParser())


//routes

import userRouter from "./routes/user.routes.js"
//man chaha naam kyuki isko export default kara rakha h


//routes decleration 
app.use("api/v1/user", userRouter)
//localhost:7000/api/v1/user/register

export {app}