import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function ManageOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders");
      setOrders(res.data);
    } catch (err) {
      console.log(err);
      alert("Orders Load Failed");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}`, {
        status,
      });

      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Delete this order?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/orders/${id}`);
      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="manage-orders">

      <h1>📦 Manage Orders</h1>

      <table className="orders-table">
  <thead>
    <tr>
      <th>Order ID</th>
      <th>Amount</th>
      <th>Attempts</th>
      <th>Receipt</th>
      <th>Created At</th>
      <th>Status</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>
    {orders.map((order) => (
      <tr key={order._id}>
        <td>{order.orderId}</td>
        <td>₹{order.amount}</td>
        <td>{order.attempts}</td>
        <td>{order.receipt}</td>
        <td>{new Date(order.createdAt).toLocaleDateString()}</td>

        <td>
          <select
            value={order.status}
            onChange={(e) =>
              updateStatus(order._id, e.target.value)
            }
          >
            <option>Pending</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </td>

        <td>
          <button onClick={() => deleteOrder(order._id)}>
            Delete
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
      

    </div>
  );
}

export default ManageOrders;