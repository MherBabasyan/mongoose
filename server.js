import express from 'express'
import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
import mongodb from 'mongodb'
import dotenv from "dotenv/config"


const app=express()
const PORT=process.env.PORT ||3000



app.get('/',(req,res)=>{

res.json("welcome")

})



app.listen(PORT,()=>console.log(`server started on http://localhost:${PORT}`))


