import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

import {User} from "../models/user.model.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

// const registerUser = asyncHandler(async(req , res )=>{
//     res.status(200).json({
//         message:"ok"
//     })
// })


const registerUser = asyncHandler(async(req , res )=>{
    //get details from frontend 
    //validation - not empty 
    //check if user alredy exist: username , email
    //check for avatar because its compulsory 
    //upload them on cloudinary , need to check for avatar
    //create user object  - create entry in db 
    //remove password and refreshtoken field 
    //check for user creation 
    //return res 

    const {fullName , email, password, username}= req.body

    console.log("fullName: ", fullName);

    //validation 
    // if(fullName == ""){
    //     throw new ApiError(400,"all fields are required")
    // }

    if(
        [fullName,email,username,password].some((field)=>
        field?.trim() === "")
    ){
        throw new ApiError(400, "All field are required")
    }
})

//already exist 
const existedUser = User.findOne({
    $or : [{ username }, { email }]
})

if(existedUser){
    throw new ApiError(409, "User with email or username already exist ")
}

//file handling 
const avatarLocalPath = req.files?.avatar[0]?.path;
const coverImageLocalPath = req.files?.coverImage[0]?.path;

if(!avatarLocalPath){
    throw new ApiError(400 ,"avatar file is required")
}

//upload on cloudinary
const avatar = await uploadOnCloudinary(avatarLocalPath)
const coverImage = await uploadOnCloudinary(coverImageLocalPath)

if(!avatar){
    throw new ApiError(400, "avatar file is required")
}

// now entry in DB 
 const user = await User.create({
    fullName,
    email,
    avatar: avatar.url,
    coverImage:coverImage?.url || "",
    password,
    username: username.toLowerCase()
 })

const createdUser = await User.findById(user.email._id).select(
    "-password -refreshToken" 
)

if(!createdUser){
    throw new ApiError (500,"somethig went wrong while registring the user")
}

return res.status(201).json(
    new ApiResponse(200,createdUser, "User registered successfully")
)


export {registerUser}