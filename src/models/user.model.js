import mongoose, { Schema } from "mongoose";

import bcrypt from "bcrypt.js";
import { JsonWebTokenError } from "jsonwebtoken";

const userSchema = new Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
        index:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true,
    },
    fullName:{
        type:String,
        required:true,
        lowercase:true,
        trim:true,
        index:true
    },
    avatar:{
        type:String, // from cloudinary url
        required:true,
    },
    coverImage:{
        type:String, // from cloudinary url
        required:true,
    },
    password:{
        type:String, 
        required:[true,"password is required"]
    },
    watchHistory:[
        {
            type:Schema.Types.ObjectId,
            ref:"Video"
        }
    ],
    refreshToken:{
        type:String
    }
},{timestamps:true})


//middeleware lga diya h 
userSchema.pre("save",async function (next) {
    if(!this.ismodified("password")) return next();
    this.password = bcrypt.hash(this.password, 10)
    next()
})

// custom methods 
userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password , this.password)
}

//jwt tokens 
userSchema.methods.genrateAccessToken = function(){
    jwt.sign(
        {
            _id: this.id,
            email:this.email,
            username:this.username,
            fullName:this.fullName
        },
        process.env.ACCESS_TOKEN_SCREAT,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

userSchema.methods.genrateRefreshToken = function(){
    jwt.sign(
        {
            _id: this.id,
        },
        process.env.REFESH_TOKEN_SCREAT,
        {
            expiresIn:process.env.REFESH_TOKEN_EXPIRY
        }
    )
}


export const User = mongoose.model("User",userSchema)