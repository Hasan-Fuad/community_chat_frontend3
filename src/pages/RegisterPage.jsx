import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import InputField from "../components/InputField.jsx";
import axiosClient from "../api/axiosClient";
import Header from "../components/Header.jsx";

export default function RegisterPage() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosClient.post("/auth/register", form);
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="pageWrap">
            <Header />
            <div className="Card">
                <h2>Create an account</h2>
                <p>Please fill in the fields below.</p>
                <form onSubmit={handleSubmit}>
                        <InputField
                            label="Name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                        />
                        <InputField
                            label="Email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                        />
                        <InputField
                            label="Password"
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                        />
                        {error && <p className="error">{error}</p>}
                        <button className="submit">Sign up</button>
                </form>
                <p className="switch-link">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>

    );
}