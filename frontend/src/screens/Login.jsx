import React, { useState } from 'react';
import { Link } from "react-router-dom";

export default function Login() {

  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });

  const onChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/loginuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    });

    const json = await response.json();

    if (!json.success) {
      alert("Enter valid credentials");
    }

    if (json.success) {
      localStorage.setItem("authToken", json.authToken);
      localStorage.setItem("userEmail", credentials.email);
      window.location.href = "/";
    }
  };

  return (
    <div className='container mt-5'>
      <form onSubmit={handleSubmit} autoComplete="off">

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={credentials.email}
            onChange={onChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value={credentials.password}
            onChange={onChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success">
          Login
        </button>

        <Link to='/createuser' className='m-3 btn btn-danger'>
          I'm a New User
        </Link>

      </form>
    </div>
  );
}