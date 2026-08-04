import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";
import ManageOrders from "./ManageOrders";
import Cart from "./Cart";
import Checkout from "./Checkout";
import Shop from "./Shop";
import AdminDashboard from "./AdminDashboard";
import AddProduct from "./AddProduct";
import ManageProducts from "./ManageProducts";
import ProductDetails from "./ProductDetails";
import EditProduct from "./EditProduct";

function App() {



  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const filteredProducts = products.filter((item) =>
  (item.name || "").toLowerCase().includes((search || "").toLowerCase())
);
 

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        console.log(res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };
  return (
    <BrowserRouter>
      <nav>

        <h1>🛒 ShopNest</h1>
        <div>

          <Link to="/shop">
            Shop
          </Link>


          <Link to="/cart">
            Cart ({cart.length})
          </Link>

         <Link to="/admin">
            Admin
      </Link>
        <button> Logout</button>
        </div>
       

      </nav>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search Product..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}

        />

      </div>



    <Routes>

  <Route
    path="/"
    element={
      <Shop
        products={filteredProducts}
        addToCart={addToCart}
      />
    }
  />

  <Route
    path="/shop"
    element={
      <Shop
        products={filteredProducts}
        addToCart={addToCart}
      />
    }
  />

  <Route
    path="/cart"
    element={
      <Cart
        cart={cart}
        setCart={setCart}
      />
    }
  />

  <Route
  path="/checkout"
  element={<Checkout cart={cart} />}
/>

  <Route
    path="/product/:id"
    element={
      <ProductDetails
        products={products}
        addToCart={addToCart}
      />
    }
  />

  <Route path="/admin" element={<AdminDashboard />} />
  <Route path="/admin/products" element={<ManageProducts />} />
  <Route path="/admin/add-product" element={<AddProduct />} />
  <Route path="/admin/users" element={<h1>Users Directory</h1>} />
  <Route path="/edit/:id" element={<EditProduct />} />
<Route
  path="/admin/orders"
  element={<ManageOrders />}
/>
</Routes>



<footer className="footer">

  <h3>ShopNest</h3>

  <p>Premium E-Commerce Platform</p>

  <div className="footer-links">
    <span>Home</span>
    <span>Shop</span>
    <span>Cart</span>
    <span>Contact</span>
  </div>

  <p className="copy">
    © 2026 ShopNest. All Rights Reserved.
  </p>

</footer>
    </BrowserRouter>

  );

}


export default App;