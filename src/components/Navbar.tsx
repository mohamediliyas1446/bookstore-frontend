import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

 return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">BookStore</Link>
      </div>
      <ul className={`nav-links ${open ? "active" : ""}`}>
        <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link to="/books" onClick={() => setOpen(false)}>Books</Link></li>
        {!username && <li><Link to="/login" onClick={() => setOpen(false)}>Login</Link></li>}
        {!username && <li><Link to="/register" onClick={() => setOpen(false)}>Register</Link></li>}
        {username && <li className="welcome">Hi, {username}</li>}
        {username && <li><button onClick={handleLogout}>Logout</button></li>}
      </ul>
      <div className="hamburger" onClick={() => setOpen(!open)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
