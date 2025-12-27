import mongoose from "mongoose";


const userSchema=mongoose.Schema({

firstName:{

type:String,
required:true,
trim:true
},



lsatName:{

type:String,
required:true,
trim:true,





}
,





age:{

type:Number,
required:true





},


password:{

type:String,
required:true,
select:false




}
,


email:{
type:String,
unique:true





}



})


export default mongoose.model("User",userSchema)