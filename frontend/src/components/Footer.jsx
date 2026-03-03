import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        
        {/* Left side: branding */}
        <div className="mb-3 mb-md-0">
          <h5 className="mb-0">FoodApp</h5>
          <small>&copy; {new Date().getFullYear()} Get Food</small>
        </div>

        {/* Right side: links */}
        <div className="d-flex gap-3">
          <Link to="/" className="text-white text-decoration-none">Home</Link>
          <Link to="/menu" className="text-white text-decoration-none">Menu</Link>
          <Link to="/orders" className="text-white text-decoration-none">Orders</Link>
          <Link to="/contact" className="text-white text-decoration-none">Contact</Link>
        </div>
      </div>
    </footer>
  );
}