import React, { useState } from "react";
import { useDispatchCart } from "../contextReducer";

export default function Card({ id, foodname, options, imgSrc }) {

  const dispatch = useDispatchCart();

  const priceOptions = options ? options[0] : {};
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState(Object.keys(priceOptions)[0] || "Full");

  const finalPrice = qty * (priceOptions[size] || 0);

  const handleAddtoCart = () => {
    dispatch({
      type: "ADD",
      id: id,
      name: foodname,
      img: imgSrc,
      qty: qty,
      size: size,
      price: finalPrice
    });

    console.log("Added to cart");
  };

  return (
    <div className="card mt-3 shadow" style={{ width: "16rem" }}>
      
      <img
        src={imgSrc}
        className="card-img-top"
        alt={foodname}
        style={{ height: "160px", objectFit: "cover" }}
      />
  
      <div className="card-body">
        <h5 className="card-title">{foodname}</h5>
  
        <div className="d-flex gap-2 align-items-center mt-2">

          <select
            className="form-select bg-success text-white"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          >
            {Array.from({ length: 6 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          <select
            className="form-select bg-success text-white"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            {Object.keys(priceOptions).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          <div className="bg-dark text-white rounded px-3 py-2">
            ₹{finalPrice}
          </div>

        </div>

        <hr />

        <button
          className="btn btn-success"
          onClick={handleAddtoCart}
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}