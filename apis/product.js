import exp from "express";
export const prodapp=exp.Router();
import { prodmodel } from "../models/prodmodel.js";

prodapp.post('/products', async (req, res) => {
  let products = req.body
  let prodschema = new prodmodel(products)
  await prodschema.save()
  console.log(prodschema)

  res.status(201).json({ message: "product created", product: prodschema })
})


