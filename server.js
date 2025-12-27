import express from 'express'
import bcrypt from 'bcrypt'
import mongoose from 'mongoose'
import mongodb from 'mongodb'
import dotenv from "dotenv/config"
import { connectDB } from './config/db.js'
import publicRoutes from "./routes/public.route.js"
import authRoutes from './routes/auth.route.js'

const app=express()
const PORT=process.env.PORT ||3000


app.use(express.json())

app.use('/',publicRoutes)

app.use('/auth',authRoutes)







const startServer = async ()=>{


try{

await connectDB()

app.listen(PORT,()=>console.log(`server started on http://localhost:${PORT}`))


}catch(err){

console.error(`something went wrong`,err)
process.exit(1)



}






}

startServer()







