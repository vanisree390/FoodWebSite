import React from "react";
import { useCart, useDispatchCart } from "../contextReducer";
import { useNavigate } from "react-router-dom";

export default function MyCart() {

  const cart = useCart();
  const dispatch = useDispatchCart();
  const navigate = useNavigate();

  // 🔹 Calculate Total Price
  const totalPrice = cart?.reduce((total, item) => {
    return total + item.price;
  }, 0);

  const handleOrder = async () => {

    try {
      const response = await fetch("http://localhost:5000/api/orderData", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: localStorage.getItem("userEmail"),
          order_data: cart
        })
      });

      const json = await response.json();

      if (json.success) {
        alert("Order Placed Successfully!");
        dispatch({ type: "CLEAR" });
        navigate("/myorders");   // 🔥 Go to My Orders page
      } else {
        alert("Failed to place order");
      }

    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  // 🔹 If Cart Empty
  if (!cart || cart.length === 0) {
    return <h3 className="text-center mt-5">Cart is Empty</h3>;
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">My Cart</h2>

      {cart.map((item, index) => (
        <div key={index} className="card p-3 mb-3 d-flex flex-row align-items-center">

          <img
            src={item.img}
            alt={item.name}
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
          />

          <div className="ms-3 flex-grow-1">
            <h5>{item.name}</h5>
            <p>Qty: {item.qty}</p>
            <p>Size: {item.size}</p>
            <h6>₹{item.price}</h6>
          </div>

          {/* 🔴 DELETE BUTTON */}
          <button
            className="btn btn-danger"
            onClick={() => dispatch({ type: "REMOVE", index })}
          >
            Delete
          </button>

        </div>
      ))}

      {/* 🔹 TOTAL PRICE */}
      <h4 className="mt-4">Total Price: ₹{totalPrice}</h4>

      {/* 🔹 PLACE ORDER BUTTON */}
      <button
        className="btn btn-success mt-3"
        onClick={handleOrder}
      >
        Place Order
      </button>

    </div>
  );
}