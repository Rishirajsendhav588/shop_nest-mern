require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Razorpay = require("razorpay");
const multer = require("multer");
const path = require("path");

const Product = require("./models/Product");
const Order = require("./models/Order");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });


mongoose
  .connect("mongodb://127.0.0.1:27017/shop_nest")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


const razorpay = new Razorpay({

  key_id: process.env.RAZORPAY_KEY_ID,

  key_secret: process.env.RAZORPAY_KEY_SECRET

});



// GET ALL PRODUCTS
app.get("/api/products", async (req,res)=>{

 try{

 const products = await Product.find();

 res.json(products);

 }catch(error){

 res.status(500).json({message:error.message});

 }

});




// GET SINGLE PRODUCT
app.get("/api/products/:id", async(req,res)=>{

 try{

 const product = await Product.findById(req.params.id);

 res.json(product);

 }catch(error){

 res.status(500).json({message:error.message});

 }

});




// ADD PRODUCT
app.post("/api/products", upload.single("image"), async (req, res) => {
  try {

    const product = await Product.create({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      stock: req.body.stock,
      image: req.file.filename,
    });

    res.json(product);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});




// UPDATE PRODUCT
app.put("/api/products/:id", async(req,res)=>{

 try{

 const product = await Product.findByIdAndUpdate(
 req.params.id,
 req.body,
 {new:true}
 );

 res.json(product);

 }catch(error){

 res.status(500).json({message:error.message});

 }

});




// DELETE PRODUCT
app.delete("/api/products/:id", async(req,res)=>{

 try{

 await Product.findByIdAndDelete(req.params.id);

 res.json({
 message:"Product Deleted Successfully"
 });

 }catch(error){

 res.status(500).json({message:error.message});

 }

});
app.post("/create-order", async (req, res) => {

  try {

    console.log("KEY_ID:", process.env.RAZORPAY_KEY_ID);
console.log("SECRET EXISTS:", !!process.env.RAZORPAY_KEY_SECRET);

    const order = await razorpay.orders.create({
      amount: Number(req.body.amount) * 100,
      currency: "INR",
      receipt: "shopnest_order"
    });

    res.json(order);

  } catch (error) {

    console.log("Razorpay Error:", error);

    res.status(500).json({
      message: error.message
    });

  }

});
// Save Order
app.post("/api/orders", async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.json(order);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
});

// Get All Orders
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.log("Order Error:", error);
    res.status(500).json({
      message: error.message,
      stack: error.stack,
    });
  }
});

// Update Order Status
app.put("/api/orders/:id", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete Order
app.delete("/api/orders/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);

    res.json({
      message: "Order Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

  app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


app.listen(5000,()=>{

 console.log("Server running on port 5000");
// CREATE RAZORPAY ORDER

});