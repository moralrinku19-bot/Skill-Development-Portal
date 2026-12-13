
import React from "react";
import {
  People,
  MenuBook,
  School,
  TrendingUp,
  PersonAdd,
  Assessment
} from "@mui/icons-material";
import "./AdminDashboard.css";

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome to the SkillBridge Administration Panel.</p>
        </div>
        <Assessment className="admin-header-icon" />
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <People />
          <h2>500+</h2>
          <p>Total Students</p>
        </div>

        <div className="admin-stat-card">
          <MenuBook />
          <h2>06</h2>
          <p>Total Courses</p>
        </div>

        <div className="admin-stat-card">
          <PersonAdd />
          <h2>120+</h2>
          <p>New Registrations</p>
        </div>

        <div className="admin-stat-card">
          <TrendingUp />
          <h2>85%</h2>
          <p>Platform Growth</p>
        </div>
      </div>

      <div className="admin-content">
        <h2>Platform Management</h2>

        <div className="admin-management-grid">
          <div className="admin-management-card">
            <People />
            <h3>Manage Students</h3>
            <p>Monitor student information and registrations.</p>
          </div>

          <div className="admin-management-card">
            <School />
            <h3>Manage Courses</h3>
            <p>Organize courses and learning resources.</p>
          </div>

          <div className="admin-management-card">
            <Assessment />
            <h3>View Reports</h3>
            <p>Review platform performance and activity.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
