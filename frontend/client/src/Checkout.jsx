import { useState } from "react";
import axios from "axios";

function Checkout({ cart = [] }) {

  const [form, setForm] = useState({
    fullName: "",
    street: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const payNow = async () => {
    try {

      const { data } = await axios.post(
        "http://localhost:5000/create-order",
        {
          amount: total,
        }
      );

      const options = {
       key: "rzp_test_T8Xxr2wPHiga4Q",
        amount: data.amount,
        currency: "INR",
        name: "ShopNest",
        description: "Order Payment",
        order_id: data.id,
handler: async function (response) {

  try {

    await axios.post("http://localhost:5000/api/orders", {

      customerName: form.fullName,

      address:
        form.street +
        ", " +
        form.city +
        ", " +
        form.postalCode +
        ", " +
        form.country,

      phone: "9999999999",

      products: cart.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: 1,
        image: item.image,
      })),

      total: total,

      paymentId: response.razorpay_payment_id,

      status: "Pending",

    });

    alert("Order Placed Successfully");

  } catch (err) {

    console.log(err);

    alert("Order Save Failed");

  }

},
       
        prefill: {
          name: form.fullName,
        },
      };

      const razor = new window.Razorpay(options);
      razor.open();

    } catch (err) {
      console.log(err.response?.data || err);
      alert("Payment Failed");
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-card">

        <h1>Checkout</h1>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="street"
          placeholder="Street"
          value={form.street}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
        />

        <input
          type="text"
          name="postalCode"
          placeholder="Postal Code"
          value={form.postalCode}
          onChange={handleChange}
        />

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={form.country}
          onChange={handleChange}
        />

        <hr />

      <h2>Total to Pay: ₹{Number(total).toFixed(2)}</h2>

        <button className="pay-btn" onClick={payNow}>
          Pay Now
        </button>

      </div>
    </div>
  );
}

export default Checkout;