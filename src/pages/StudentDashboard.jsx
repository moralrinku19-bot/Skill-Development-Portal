
import React from "react";
import {
  School,
  MenuBook,
  TrendingUp,
  Work,
  Assignment,
  CheckCircle
} from "@mui/icons-material";
import "./StudentDashboard.css";

function StudentDashboard() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Student Dashboard</h1>
          <p>Welcome to your SkillBridge learning dashboard!</p>
        </div>
        <School className="dashboard-header-icon" />
      </div>

      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <MenuBook />
          <h3>06</h3>
          <p>Available Courses</p>
        </div>

        <div className="dashboard-stat">
          <TrendingUp />
          <h3>65%</h3>
          <p>Learning Progress</p>
        </div>

        <div className="dashboard-stat">
          <Assignment />
          <h3>04</h3>
          <p>Learning Tasks</p>
        </div>

        <div className="dashboard-stat">
          <CheckCircle />
          <h3>02</h3>
          <p>Completed Courses</p>
        </div>
      </div>

      <section className="dashboard-section">
        <h2>My Learning Activities</h2>

        <div className="dashboard-activity">
          <div>
            <h3>Web Development</h3>
            <p>HTML, CSS and JavaScript</p>
            <div className="progress-bar">
              <div style={{ width: "75%" }}></div>
            </div>
            <span>75% Completed</span>
          </div>
        </div>

        <div className="dashboard-activity">
          <div>
            <h3>Python Programming</h3>
            <p>Python Fundamentals</p>
            <div className="progress-bar">
              <div style={{ width: "50%" }}></div>
            </div>
            <span>50% Completed</span>
          </div>
        </div>
      </section>

      <section className="dashboard-career">
        <Work />
        <div>
          <h2>Career Development</h2>
          <p>
            Explore career opportunities and improve your professional skills.
          </p>
        </div>
      </section>
    </div>
  );
}

export default StudentDashboard;
