import exp from "express";
export const userapp = exp.Router();
import { usermodel } from "../models/usermodel.js";
import { hash } from "bcryptjs";
import{ prodmodel} from "../models/prodmodel.js";

userapp.post('/user', async (req, res) => {
  let userbody = req.body;
  let userdoc = await new usermodel(userbody);
  userdoc.save();  
  console.log(userdoc);
  res.status(201).json({message: "user created", userdoc});
});
userapp.post("/users", async (req, res) => {
  let user = req.body;

  user.password = await hash(user.password, 10);

  let savedUser = new usermodel(user);

  res.status(201).json({ message: "User created" ,savedUser});
});

userapp.post('/usersemail',async(req,res)=>{
   let user2=req.body

   let hashedpassword=await hash(user2.password,10)
   user2.password=hashedpassword
   let existinguser=await usermodel.findOne({email:user2.email})
   if(existinguser)
   {
      res.status(409).json({message:"email already exists"})
   }
  else {
  let userdoc = new usermodel(user2);
  await userdoc.save();
  res.status(201).json({ userdoc });
}
})
userapp.put("/user-cart/user-id/:uid/product-id/:pid", async (req, res) => {
  let { uid, pid } = req.params;

  let user = await usermodel.findById(uid);
  if (!user) return res.status(404).json({ message: "invalid user" });

  let product = await prodmodel.findById(pid);
  if (!product) return res.status(404).json({ message: "invalid product" });

  // check if product already exists in cart
  let cartItem = user.cart.find(
    item => item.product.toString() === pid
  );
let updated;
  //increment quantity
  if (cartItem) {
    updated = await usermodel.findOneAndUpdate(
      { _id: uid, "cart.product": pid },
      { $inc: { "cart.$.quantity": 1 } },
      { new: true }
    ).populate("cart.product");
  }
  // push new product with quantity = 1
  else {
    updated = await usermodel.findByIdAndUpdate(
      uid,
      { $push: { cart: { product: pid, quantity: 1 } } },
      { new: true }
    ).populate("cart.product");
  }

  res.status(200).json(updated);
});

userapp.get("/users/:id",async(req,res)=>{
  try{
   let uid=req.params.id;
   let userobj=await usermodel.findById(uid).populate("cart.product")
     if (!userobj) {
      return res.status(404).json({
        message: "Product not found"
      });
    }
else{
    // if product found
    res.status(200).json({
      message: "Product fetched successfully",
      payload: userobj
    });
  }
  } catch (error) {
    res.status(500).json({
      message: "Error occurred",
      reason: error.message
    });
  }
});