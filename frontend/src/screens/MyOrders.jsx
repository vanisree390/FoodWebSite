import React, { useEffect, useState } from "react";

export default function MyOrders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const fetchOrders = async () => {

      const response = await fetch("http://localhost:5000/api/myOrderData", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: localStorage.getItem("userEmail")
        })
      });

      const data = await response.json();
      setOrders(data.orderData);
    };

    fetchOrders();

  }, []);

  if (!orders || orders.length === 0) {
    return <h3 className="text-center mt-5">No Orders Found</h3>;
  }

  return (
    <div className="container mt-5">
      <h2>My Orders</h2>

      {orders.map((item, index) => (
        <div key={index} className="card p-3 mb-3 d-flex flex-row align-items-center">

          <img
            src={item.img}
            alt={item.name}
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
          />

          <div className="ms-3">
            <h5>{item.name}</h5>
            <p>Qty: {item.qty}</p>
            <p>Size: {item.size}</p>
            <h6>₹{item.price}</h6>
          </div>

        </div>
      ))}

    </div>
  );
}