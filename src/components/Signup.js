import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Signup() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.name ||
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            setMessage("Please fill all fields ❗");
        } else if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match ❌");
        } else {
            setMessage("Account Created Successfully ✅");
            console.log(formData);
        }
    };

    return (
        <div className="container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Create Account</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />

                <button type="submit">Create Account</button>

                <p>{message}</p>

                {/* 🔥 Login Button */}
                <Link to="/">
                    <button type="button">
                        Go to Login
                    </button>
                </Link>
            </form>
        </div>
    );
}

export default Signup;