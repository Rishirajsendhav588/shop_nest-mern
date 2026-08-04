import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <nav>
        <h1>🛒 ShopNest</h1>

        <Link to="/cart">
          Cart
        </Link>
      </nav>

      <h1>Products</h1>

      {products.map((item) => (
        <div key={item._id}>
          <img
            src={item.image}
            alt={item.name}
            width="200"
          />

          <h2>{item.name}</h2>

          <h3>₹{item.price}</h3>

          <p>{item.description}</p>

          <button>Add To Cart</button>
        </div>
      ))}
    </div>
    
  );
}
<Link to={`/product/${item._id}`}>
  <button>View Details</button>
</Link>
import { Link } from "react-router-dom";
export default Home;