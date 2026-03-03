import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Badge from "react-bootstrap/Badge";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Cart from "../screens/MyCart";
import { useCart } from "../contextReducer";   // adjust path if needed

export default function Navbar() {

    const navigate = useNavigate();
  
    const cartData = useCart();   // ✅ declare first
  
    console.log("Cart Data:", cartData);  // ✅ use after declaration
  
    const [cartView, setCartView] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("authToken")) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container-fluid">

          <Link className="navbar-brand fs-1 fst-italic" to="/">
            GoFood
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">

            <ul className="navbar-nav me-auto mb-2">

              <li className="nav-item">
                <Link className="nav-link fs-5" to="/">
                  Home
                </Link>
              </li>

              {isLoggedIn && (
                <li className="nav-item">
                  <Link className="nav-link fs-5" to="/myorders">
                    My Orders
                  </Link>
                </li>
              )}

            </ul>

            <div className="d-flex">

              {!isLoggedIn ? (
                <>
                  <Link className="btn bg-white text-success mx-1" to="/login">
                    Login
                  </Link>
                  <Link className="btn bg-white text-success mx-1" to="/createuser">
                    SignUp
                  </Link>
                </>
              ) : (
                <>
                  {/* MY CART BUTTON */}
                  <Button
                    className="btn bg-white text-success mx-1"
                    onClick={() => setCartView(true)}
                  >
                    My Cart{" "}
                    <Badge bg="danger">
                      {cartData.length}
                    </Badge>
                  </Button>

                  {/* LOGOUT */}
                  <button
                    className="btn bg-white text-danger mx-1"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              )}

            </div>

          </div>
        </div>
      </nav>

      {/* MODAL */}
      <Modal
        show={cartView}
        onHide={() => setCartView(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Your Cart</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Cart />
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setCartView(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}