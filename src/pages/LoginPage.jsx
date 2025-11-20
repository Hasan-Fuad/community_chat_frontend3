import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import InputField from "../components/InputField";
import Header from "../components/Header.jsx";

export default function LoginPage() {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axiosClient.post("/auth/login", form);
            localStorage.setItem("token", res.data.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.data.user));

            navigate("/profile");

        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="pageWrap">
            <Header/>
            <div className="Card">
                <h2>Welcome back!</h2>
                <p>We’re so excited to see you again!</p>

                <form onSubmit={e => e.preventDefault()}>
                    <InputField
                        label="EMAIL OR PHONE NUMBER"
                        value={form.email}
                        onChange={handleChange}
                        type="email"
                        name="email"
                    />

                    <InputField
                        label="PASSWORD"
                        value={form.password}
                        onChange={handleChange}
                        type="password"
                        name="password"
                    />

                    <button
                        className="submit"
                        onClick={handleSubmit}
                    >
                        Log In
                    </button>

                    {error && <p className="error">{error}</p>}
                </form>

                <div className="needAcct">
                    Need an account? <a href="#" className="link">Register</a>
                </div>
            </div>
        </div>

    );
}
