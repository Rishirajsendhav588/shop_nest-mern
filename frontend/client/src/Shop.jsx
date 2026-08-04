import { Link } from "react-router-dom";

function Shop({ products }) {
  return (
    <div className="products">
      {products.map((item) => (
        <div className="card" key={item._id}>

         <img
          src={`http://localhost:5000/uploads/${item.image}`}
          alt={item.name}
          />
          <h3 className="product-name">
            {item.name}
          </h3>

          <p>₹{Number(item.price).toFixed(2)}</p>

          <p>{item.description}</p>

          <Link to={`/product/${item._id}`}>
            <button>View Details</button>
          </Link>

        </div>
      ))}
    </div>
  );
}

export default Shop;