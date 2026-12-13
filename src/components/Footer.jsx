
import React from "react";
import { Link } from "react-router-dom";
import {
  School,
  Facebook,
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn
} from "@mui/icons-material";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <div className="footer-logo">
            <School />
            <h2>Skill<span>Bridge</span></h2>
          </div>

          <p>
            Empowering students and young people with
            digital skills, career guidance and learning
            opportunities for a better future.
          </p>

          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><Facebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><LinkedIn /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/career">Career Guidance</Link>
          <Link to="/schemes">Government Schemes</Link>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          <Link to="/courses">Online Learning</Link>
          <Link to="/career">Career Planning</Link>
          <Link to="/career">Interview Preparation</Link>
          <Link to="/courses">Digital Skills</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><Email /> info@skillbridge.com</p>
          <p><Phone /> +91 9876543210</p>
          <p><LocationOn /> India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 SkillBridge. All Rights Reserved.
        </p>
        <p>Learn • Grow • Succeed</p>
      </div>
    </footer>
  );
}

export default Footer;
