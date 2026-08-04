import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ManageProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = () => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchProducts();
      alert("Product Deleted Successfully");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="manage-products">

      <h1>Manage Products</h1>

      <table>

        <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Price</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
  {products.map((item) => (
    <tr key={item._id}>

      <td>
        <img
          src={`http://localhost:5000/uploads/${item.image}`}
          alt={item.name}
          width="70"
          height="70"
        />
      </td>

      <td>{item.name}</td>
      <td>₹{Number(item.price).toFixed(2)}</td>
      <td>{item.category}</td>
      <td>{item.stock}</td>

      <td>
        <button
            className="edit-btn"
            onClick={() => navigate(`/edit/${item._id}`)}>
            Edit
      </button>

        <button
          className="delete-btn"
          onClick={() => deleteProduct(item._id)}
        >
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

export default ManageProducts;