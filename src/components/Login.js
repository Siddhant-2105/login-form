import React, { useState } from "react";
import "../App.css";

function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    // Handle input change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.email === "" || formData.password === "") {
            setMessage("Please fill all fields ❗");
        } else {
            setMessage("Login Successful ✅");
            console.log(formData);
        }
    };

    return (
        <div className="container">
            <form className="login-form" onSubmit={handleSubmit}>
                <h2>Login</h2>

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

                <button type="submit">Login</button>

                <p>{message}</p>

                {/* Navigation Link */}
                <p>
                    Don't have an account?{" "}
                    <a href="/signup">Create Account</a>
                </p>
            </form>
        </div>
    );
}

export default Login;