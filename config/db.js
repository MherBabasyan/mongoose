import mongoose from "mongoose"


export const connectDB=async ()=>{

try{
await mongoose.connect(process.env.MONGODB_URI)
    console.log(`databace successfully conected`)


}catch(err){


console.error('error in mongodb connection time ')


}

}