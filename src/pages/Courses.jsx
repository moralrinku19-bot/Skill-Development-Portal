
import React from "react";
import {
  Code,
  Campaign,
  Storage,
  Psychology,
  DesignServices,
  BusinessCenter,
  AccessTime,
  School
} from "@mui/icons-material";
import { Link } from "react-router-dom";
import "./Courses.css";

const courses = [
  {
    title: "Web Development",
    category: "Technology",
    duration: "12 Weeks",
    level: "Beginner",
    description: "Learn HTML, CSS and JavaScript to build modern websites.",
    icon: <Code />
  },
  {
    title: "Digital Marketing",
    category: "Marketing",
    duration: "8 Weeks",
    level: "Beginner",
    description: "Learn SEO, social media marketing and online promotion.",
    icon: <Campaign />
  },
  {
    title: "Python Programming",
    category: "Programming",
    duration: "10 Weeks",
    level: "Beginner",
    description: "Learn Python fundamentals and develop programming skills.",
    icon: <Storage />
  },
  {
    title: "Artificial Intelligence",
    category: "Technology",
    duration: "12 Weeks",
    level: "Intermediate",
    description: "Explore AI concepts and basic machine learning.",
    icon: <Psychology />
  },
  {
    title: "Graphic Design",
    category: "Creative",
    duration: "8 Weeks",
    level: "Beginner",
    description: "Develop creative design skills and visual communication.",
    icon: <DesignServices />
  },
  {
    title: "Business Management",
    category: "Business",
    duration: "6 Weeks",
    level: "Beginner",
    description: "Understand business planning and management basics.",
    icon: <BusinessCenter />
  }
];

function Courses() {
  return (
    <div className="courses-page">
      <section className="courses-hero">
        <h1>Explore Our Courses</h1>
        <p>
          Learn new skills, improve your knowledge and prepare for your future.
        </p>
      </section>

      <section className="courses-container">
        <h2>Popular Skill Development Courses</h2>
        <p className="courses-subtitle">
          Choose a course that matches your interests and career goals.
        </p>

        <div className="courses-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="course-icon">{course.icon}</div>

              <span className="course-category">{course.category}</span>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <div className="course-info">
                <span><AccessTime /> {course.duration}</span>
                <span><School /> {course.level}</span>
              </div>

              <Link to="/register" className="course-button">
                Enroll Now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Courses;
