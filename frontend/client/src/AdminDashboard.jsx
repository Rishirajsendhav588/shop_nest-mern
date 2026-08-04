import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));

    axios
      .get("http://localhost:5000/api/orders")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));

  }, []);

  const revenue = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  return (
    <div className="admin-page">

      <h1 className="admin-title">📊 Admin Dashboard</h1>
      <p className="admin-subtitle">Welcome Back, Admin</p>

      <div className="stats">

        <div className="card">
          <h3>{products.length}</h3>
          <p>Total Products</p>
        </div>

        <div className="card">
          <h3>{orders.length}</h3>
          <p>Total Orders</p>
        </div>

        <div className="card">
          <h3>₹{revenue.toFixed(2)}</h3>
          <p>Total Revenue</p>
        </div>

        <div className="card">
          <h3>1</h3>
          <p>Total Users</p>
        </div>

      </div>

      <div className="admin-buttons">

        <Link to="/admin/add-product">
          <button>Add Product</button>
        </Link>

        <Link to="/admin/products">
          <button>Manage Products</button>
        </Link>

        <Link to="/admin/orders">
          <button>Manage Orders</button>
        </Link>

        <Link to="/admin/users">
          <button>Users</button>
        </Link>

      </div>

    </div>
  );
}

export default AdminDashboard;