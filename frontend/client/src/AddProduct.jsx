import { useState } from "react";
import axios from "axios";
import "./App.css";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: ""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("name", product.name);
  formData.append("description", product.description);
  formData.append("price", product.price);
  formData.append("category", product.category);
  formData.append("stock", product.stock);
  formData.append("image", product.image);

  await axios.post(
    "http://localhost:5000/api/products",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  alert("Product Added Successfully");

  setProduct({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    image: null,
  });
};

  return (
    <div className="add-product-page">
      <form className="add-product-card" onSubmit={addProduct}>

        <h1>Add New Product</h1>

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          rows="5"
          value={product.description}
          onChange={handleChange}
        ></textarea>

       <input
        type="number"
        name="price"
        placeholder="Price (₹)"
        min="1"
        step="1"
        value={product.price}
        onChange={handleChange}
      />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock Quantity"
          value={product.stock}
          onChange={handleChange}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setProduct({
              ...product,
              image: e.target.files[0],
            })
          }
        />

        <button>Add Product</button>

      </form>
    </div>
  );
}

export default AddProduct;