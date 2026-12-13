
import React from "react";
import {
  AccountBalance,
  School,
  WorkspacePremium,
  Groups,
  ArrowForward
} from "@mui/icons-material";
import "./Schemes.css";

const schemes = [
  {
    icon: <School />,
    title: "Skill India Mission",
    description:
      "A government initiative focused on improving employability through skill development and vocational training.",
    benefit: "Skill training opportunities",
    link: "https://www.skillindia.gov.in/"
  },
  {
    icon: <WorkspacePremium />,
    title: "Pradhan Mantri Kaushal Vikas Yojana",
    description:
      "A skill development initiative that supports eligible candidates through industry-relevant training.",
    benefit: "Training and certification",
    link: "https://www.msde.gov.in/"
  },
  {
    icon: <Groups />,
    title: "National Career Service",
    description:
      "A platform that connects job seekers with employers and provides career-related services.",
    benefit: "Job search and career services",
    link: "https://www.ncs.gov.in/"
  },
  {
    icon: <AccountBalance />,
    title: "National Apprenticeship Promotion Scheme",
    description:
      "Supports apprenticeship training to help candidates gain practical workplace experience.",
    benefit: "Apprenticeship opportunities",
    link: "https://www.apprenticeshipindia.gov.in/"
  }
];

function Schemes() {
  return (
    <div className="schemes-page">
      <section className="schemes-hero">
        <h1>Government Schemes</h1>
        <p>
          Discover skill development, training and employment opportunities.
        </p>
      </section>

      <section className="schemes-intro">
        <h2>Explore Government Opportunities</h2>
        <p>
          Learn about government initiatives that support students,
          job seekers and individuals who want to improve their skills.
          Check official websites for eligibility and current application details.
        </p>
      </section>

      <section className="schemes-container">
        <div className="schemes-grid">
          {schemes.map((scheme, index) => (
            <div className="scheme-card" key={index}>
              <div className="scheme-icon">{scheme.icon}</div>

              <h3>{scheme.title}</h3>

              <p>{scheme.description}</p>

              <div className="scheme-benefit">
                <strong>Key Benefit:</strong> {scheme.benefit}
              </div>

              <a
                href={scheme.link}
                target="_blank"
                rel="noopener noreferrer"
                className="scheme-button"
              >
                Official Website <ArrowForward />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="schemes-note">
        <h3>Important Information</h3>
        <p>
          Scheme availability, eligibility, benefits and application dates
          may change. Always verify the latest information through the
          official government website before applying.
        </p>
      </section>
    </div>
  );
}

export default Schemes;
