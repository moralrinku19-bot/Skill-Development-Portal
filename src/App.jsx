
import React from "react";
import { HashRouter, Routes, Route, Link } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import StudentDashboard from "./pages/StudentDashboard";
import Career from "./pages/Career";
import Schemes from "./pages/Schemes";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";
import "./pages/Pages.css";

function App() {
  return (
    <HashRouter>
      <div className="app-container">

        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/career" element={<Career />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />

      </div>
    </HashRouter>
  );
}

function NotFound() {
  return (
    <section className="page-shell">
      <div className="page-content page-not-found">
        <span className="page-eyebrow">404 - PAGE NOT FOUND</span>
        <h1>This page isn&apos;t here.</h1>
        <p>Try one of the links in the navigation to keep exploring SkillBridge.</p>
        <Link className="page-button" to="/">Go to home</Link>
      </div>
    </section>
  );
}

export default App;
