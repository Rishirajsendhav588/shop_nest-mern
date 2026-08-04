
const express = require("express");
const router = express.Router();


router.get("/test", (req, res) => {
  res.send("Route Working");
});

module.exports = router;


const {
  getProducts,
  getSingleProduct,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
  


// GET ALL PRODUCTS
router.get("/products/:id", getSingleProduct);
router.put("/products/:id", updateProduct);

router.get("/products", getProducts);

// ADD PRODUCT
router.post("/products", addProduct);


// DELETE PRODUCT
router.delete("/products/:id", deleteProduct);



module.exports = router;