
import React from "react";
import { Link } from "react-router-dom";
import {
  School,
  Home,
  MenuBook,
  Work,
  Info,
  Phone,
  AccountBalance,
  Login,
  PersonAdd
} from "@mui/icons-material";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        <div className="logo-icon">
          <School />
        </div>

        <div className="logo-text">
          <h2>Skill<span>Bridge</span></h2>
          <p>Learn • Grow • Succeed</p>
        </div>
      </Link>

      <div className="nav-links">
        <Link to="/"><Home /> Home</Link>
        <Link to="/about"><Info /> About</Link>
        <Link to="/courses"><MenuBook /> Courses</Link>
        <Link to="/career"><Work /> Career</Link>
        <Link to="/schemes"><AccountBalance /> Schemes</Link>
        <Link to="/contact"><Phone /> Contact</Link>
        <Link to="/student-dashboard">Student Dashboard</Link>
        <Link to="/admin-dashboard">Admin Dashboard</Link>
      </div>

      <div className="nav-buttons">
        <Link to="/login" className="login-btn">
          <Login /> Login
        </Link>

        <Link to="/register" className="register-btn">
          <PersonAdd /> Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
