import exp from "express";
import { connect } from "mongoose"
import { userapp } from "./apis/user.js";
import { prodapp } from "./apis/product.js";
const app=exp() 
app.use(exp.json())
 app.use('/user-api',userapp)
 app.use('/prod-api',prodapp)
app.use((err,req,res,next)=>{
    res.status(500).json({message:"error",reason:err.message});
    })
 async function connectdb()
 {

    try{
        await connect("mongodb://localhost:27017/eco")
        console.log("connected")
        app.listen(4000,()=>console.log("connected sucesfully"))
    }
    catch(err){
        console.log("error",err)

    }
 }
 connectdb()

