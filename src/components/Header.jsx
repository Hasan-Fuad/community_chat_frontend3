import {Link, useNavigate} from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();
    return (
        <header className="header">
            <nav className="nav">
                <div className="logo">UniConnect</div>
                <ul className="links">
                    <li>
                        <Link to="/about">About</Link>
                    </li>
                    <li>
                        <Link to="/contact">contact</Link>
                    </li>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                    <li>
                        <Link to="/register">Register</Link>
                    </li>
                </ul>
                <button className="primary" onClick={() => navigate("/feed")}>Launch</button>
            </nav>
        </header>
    );
}