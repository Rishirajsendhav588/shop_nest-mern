const mongoose = require("mongoose");


const productSchema = new mongoose.Schema({

name:{
type:String
},

price:{
type:Number
},

description:{
type:String
},

image:{
type:String
},

category:{
type:String
},

stock:{
type:Number
}

});


module.exports = mongoose.model(
"Product",
productSchema,
"products"
);