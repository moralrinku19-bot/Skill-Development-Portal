
import React from "react";
import { Link } from "react-router-dom";
import {
  School,
  Computer,
  Campaign,
  Groups,
  TrendingUp,
  CheckCircle,
  ArrowForward,
  Work,
  SupportAgent
} from "@mui/icons-material";
import "./Home.css";

function Home() {
  const courses = [
    {
      icon: <Computer />,
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React to build modern websites.",
      level: "Beginner Friendly"
    },
    {
      icon: <Campaign />,
      title: "Digital Marketing",
      description: "Understand SEO, social media marketing and online promotion.",
      level: "Beginner Friendly"
    },
    {
      icon: <School />,
      title: "Python Programming",
      description: "Develop programming skills and learn Python fundamentals.",
      level: "Beginner Friendly"
    }
  ];

  const features = [
    "Practical skill-based learning",
    "Career and interview guidance",
    "Easy learning resources",
    "Employment preparation support"
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            Learn Today, Lead Tomorrow
          </span>

          <h1>
            Build Your Skills.
            <br />
            <span>Shape Your Future.</span>
          </h1>

          <p>
            Discover new skills, explore career opportunities
            and prepare yourself for a successful future with
            SkillBridge.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="primary-btn">
              Explore Courses <ArrowForward />
            </Link>

            <Link to="/register" className="secondary-btn">
              Join Now
            </Link>
          </div>

          <div className="hero-trust">
            <Groups />
            <span>Learn new skills and grow your career</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
            alt="Students learning together"
          />
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section">
        <div className="stat-card">
          <School />
          <h2>10+</h2>
          <p>Learning Courses</p>
        </div>

        <div className="stat-card">
          <Groups />
          <h2>500+</h2>
          <p>Learning Aspirations</p>
        </div>

        <div className="stat-card">
          <Work />
          <h2>20+</h2>
          <p>Career Resources</p>
        </div>

        <div className="stat-card">
          <TrendingUp />
          <h2>100%</h2>
          <p>Growth Mindset</p>
        </div>
      </section>

      {/* Courses */}
      <section className="courses-section">
        <div className="section-heading">
          <span>OUR COURSES</span>
          <h2>Explore Popular Courses</h2>
          <p>
            Learn valuable skills that can help you prepare
            for future career opportunities.
          </p>
        </div>

        <div className="course-grid">
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="course-icon">
                {course.icon}
              </div>

              <span className="course-level">
                {course.level}
              </span>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <Link to="/courses">
                Learn More <ArrowForward />
              </Link>
            </div>
          ))}
        </div>

        <div className="all-courses">
          <Link to="/courses" className="primary-btn">
            View All Courses <ArrowForward />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="why-content">
          <span>WHY SKILLBRIDGE?</span>
          <h2>Learn Skills That Make a Difference</h2>

          <p>
            Our platform helps students and young people
            develop practical skills, gain knowledge and
            explore career opportunities.
          </p>

          {features.map((feature, index) => (
            <div className="feature-item" key={index}>
              <CheckCircle />
              {feature}
            </div>
          ))}

          <Link to="/about" className="primary-btn">
            Discover More <ArrowForward />
          </Link>
        </div>

        <div className="why-image">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
            alt="Students working together"
          />
        </div>
      </section>

      {/* Career Section */}
      <section className="career-section">
        <div className="career-icon">
          <SupportAgent />
        </div>

        <h2>Ready to Build Your Career?</h2>

        <p>
          Explore career guidance, improve your skills
          and take the next step towards your goals.
        </p>

        <Link to="/career" className="career-btn">
          Explore Career Guidance <ArrowForward />
        </Link>
      </section>

    </div>
  );
}

export default Home;
