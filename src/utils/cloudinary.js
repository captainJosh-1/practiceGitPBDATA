import { v2 as cloudinary } from 'cloudinary'
import fs from "fs"

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUDE_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET
});


const uploadOnCloudinary = async (localFilePath) => {
    try{
        if(!localFilePath) return null 
        // upload the file on cloudinary 
        const response =  await cloudinary.uploader.upload(localFilePath,{
            resource_type:"auto"
        })
        // file has been uploaded succesfully
        console.log("file is uploaded on cloudinary",response.url);
        return response;
        
    } catch (error) {
        fs.unlinkSync(localFilePath) // remove the locally saved temporary file as the uploade operatio gt failed 
        return null;
    }
}



// cloudinary.v2.uploader
// .upload("dog.mp4", {
//   public_id: "my_dog",
// })
// .then(result=>console.log(result));

export {uploadOnCloudinary}