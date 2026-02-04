import { Schema,model } from "mongoose";
const prodschema=new Schema({
  
  name:{
    type:String
  },
  price:{
    type:Number
  },  
  brand:{
    type:String
  },
  quantity:{
    type:Number
  }
})

export const prodmodel=model("product",prodschema)