import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
export default function Signup() {
    const navigate = useNavigate();

    const [credentials, setcredentials] = useState({
        name: "",
        email: "",
        location: "",
        password: ""
    });
    
    const onChange = (e) => {
        setcredentials({
            ...credentials, [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:5000/api/createuser", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: credentials.name,
                email: credentials.email,
                password: credentials.password,
                location: credentials.location
            }),
        });

        const json = await response.json();
        console.log(json);

        if (!json.success) {
            alert("Enter valid credentials");
        }
        if (json.success) {
            navigate("/login");
        }
    };

    return (
        <div className='container mt-5'>
            <form onSubmit={handleSubmit} autoComplete="off">
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name="name"
                        value={credentials.name}
                        onChange={onChange}
                        autoComplete="off"
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={credentials.password}
                        onChange={onChange}
                        autoComplete="new-password"
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={credentials.email}
                        onChange={onChange}
                        autoComplete="off"
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="location" className="form-label">Location</label>
                    <input
                        type="location"
                        className="form-control"
                        id="location"
                        name="location"
                        value={credentials.location}
                        onChange={onChange}
                        autoComplete="off"
                    />
                </div>

                <button type="submit" className="btn btn-success">
                    Submit
                </button>

                <Link to='/login' className='m-3 btn btn-danger'>
                    Already a User
                </Link>

            </form>
        </div>
    )
}