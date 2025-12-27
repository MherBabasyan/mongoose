import {Router} from "express"
import User from "../models/user.model.js"
const router =Router()

router.get('/register',(req,res)=>{

res.sendFile(process.cwd()+'/public/index.html')


})




router.post("/register",async (req,res)=>{



    try{
const user =res.body
const resp=await User.create(user)

res.status(201).json({message:"user succesfully created"})





    }


catch(err){

if(err.code===11000){


return res.json({message:'user with this email already exists'})


}
 return res.status(500).json({message:"something went wrong"})


}



})

export default router