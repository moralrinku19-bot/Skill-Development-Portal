import React from "react";
import {
  School,
  TrackChanges,
  Groups,
  Lightbulb,
  CheckCircle
} from "@mui/icons-material";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About SkillBridge</h1>
        <p>
          Connecting students with skills, knowledge, and career opportunities.
        </p>
      </section>

      <section className="about-intro">
        <div>
          <h2>Who We Are</h2>
          <p>
            SkillBridge is a skill development and career guidance portal
            designed to help students improve their knowledge, develop
            practical skills, and explore career opportunities.
          </p>
          <p>
            Our platform brings learning resources, career guidance, and
            information about government schemes together in one place.
          </p>
        </div>

        <div className="about-icon">
          <School />
        </div>
      </section>

      <section className="about-cards">
        <div className="about-card">
          <TrackChanges />
          <h3>Our Mission</h3>
          <p>
            To make skill development and career guidance accessible to every
            student.
          </p>
        </div>

        <div className="about-card">
          <Lightbulb />
          <h3>Our Vision</h3>
          <p>
            To build a future where students have the skills and confidence
            needed for successful careers.
          </p>
        </div>

        <div className="about-card">
          <Groups />
          <h3>Our Goal</h3>
          <p>
            To support students through learning resources, career guidance,
            and useful opportunities.
          </p>
        </div>
      </section>

      <section className="about-features">
        <h2>What We Offer</h2>
        <p><CheckCircle /> Skill development courses</p>
        <p><CheckCircle /> Career guidance and planning</p>
        <p><CheckCircle /> Government scheme information</p>
        <p><CheckCircle /> Student learning resources</p>
      </section>
    </div>
  );
}

export default About;