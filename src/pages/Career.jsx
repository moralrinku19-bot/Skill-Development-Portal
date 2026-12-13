
import React from "react";
import {
  Work,
  BusinessCenter,
  Description,
  RecordVoiceOver,
  TrendingUp,
  CheckCircle
} from "@mui/icons-material";
import "./Career.css";

const careerOptions = [
  {
    icon: <Work />,
    title: "Web Developer",
    description: "Build and maintain websites using HTML, CSS and JavaScript."
  },
  {
    icon: <BusinessCenter />,
    title: "Digital Marketing Executive",
    description: "Promote products and services through digital platforms."
  },
  {
    icon: <TrendingUp />,
    title: "Data Analyst",
    description: "Understand data and prepare reports to support decisions."
  },
  {
    icon: <Description />,
    title: "Government Jobs",
    description: "Explore government recruitment opportunities and exam preparation."
  }
];

function Career() {
  return (
    <div className="career-page">
      <section className="career-hero">
        <h1>Career Guidance</h1>
        <p>Discover your potential. Develop your skills. Build your future.</p>
      </section>

      <section className="career-intro">
        <h2>Plan Your Career With Confidence</h2>
        <p>
          Choosing the right career is an important step in your life.
          SkillBridge helps students explore career options, understand
          required skills and prepare for employment opportunities.
        </p>
      </section>

      <section className="career-options">
        <h2>Explore Career Opportunities</h2>

        <div className="career-grid">
          {careerOptions.map((career, index) => (
            <div className="career-card" key={index}>
              <div className="career-icon">{career.icon}</div>
              <h3>{career.title}</h3>
              <p>{career.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="career-tips">
        <h2>Steps to Build Your Career</h2>

        <div className="career-tip">
          <CheckCircle />
          <span>Identify your interests and strengths.</span>
        </div>

        <div className="career-tip">
          <CheckCircle />
          <span>Learn relevant skills and gain practical knowledge.</span>
        </div>

        <div className="career-tip">
          <CheckCircle />
          <span>Prepare a professional resume.</span>
        </div>

        <div className="career-tip">
          <CheckCircle />
          <span>Practice communication and interview skills.</span>
        </div>

        <div className="career-tip">
          <CheckCircle />
          <span>Apply for suitable internships and job opportunities.</span>
        </div>
      </section>

      <section className="career-interview">
        <RecordVoiceOver />
        <h2>Prepare for Your Next Interview</h2>
        <p>
          Improve your confidence, communication and interview preparation
          to become more career-ready.
        </p>
      </section>
    </div>
  );
}

export default Career;
