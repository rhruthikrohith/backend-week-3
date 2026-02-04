import { Schema,model } from "mongoose";
import { prodmodel } from "./prodmodel.js";
const cartschema=new Schema
({
    product:{
        type:Schema.Types.ObjectId,
        ref:"product"//name of prod model
    },
    quantity:{
        type:Schema.Types.ObjectId,
        ref:"product"
    }
});
const userSchema =new Schema({
  name: String,
  email: String,
  password: String,
  cart: [
    {
      product: {
        type: Schema.Types.ObjectId,
        ref: "product",
        required: true
      },
      quantity: {
        type: Number,
        default: 1
      }
    }
  ]
});


export const usermodel=model("user",userSchema)