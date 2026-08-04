import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState({});

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const increaseQty = (index) => {
    setQuantities({
      ...quantities,
      [index]: (quantities[index] || 1) + 1,
    });
  };

  const decreaseQty = (index) => {
    if ((quantities[index] || 1) > 1) {
      setQuantities({
        ...quantities,
        [index]: (quantities[index] || 1) - 1,
      });
    }
  };

  const total = cart.reduce(
    (sum, item, index) =>
      sum + Number(item.price) * (quantities[index] || 1),
    0
  );

  return (
    <div className="cart-container">
      <h2>🛒 My Cart</h2>

      {cart.map((item, index) => (
        <div className="cart-item" key={index}>
            <img
        src={`http://localhost:5000/uploads/${item.image}`}
        alt={item.name}
        width="80"
        height="80"
        />
          <h3>{item.name}</h3>
          <p>₹{Number(item.price).toFixed(2)}</p>
                  
          <button onClick={() => decreaseQty(index)}>-</button>

          <span style={{ margin: "0 10px" }}>
            {quantities[index] || 1}
          </span>

          <button onClick={() => increaseQty(index)}>+</button>

          <br />
          <br />

          <button
            className="remove-btn"
            onClick={() => removeItem(index)}
          >
            Remove
          </button>

          <hr />
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button
        className="checkout-btn"
        onClick={() => navigate("/checkout")}
      >
        Proceed To Checkout
      </button>
    </div>
  );
}

export default Cart;