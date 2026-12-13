
import React from "react";
import {
  Email,
  Phone,
  LocationOn,
  AccessTime,
  Send
} from "@mui/icons-material";
import "./Contact.css";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thank you! Your message has been received.");
    event.target.reset();
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We are here to help you with your learning and career journey.</p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            Have questions or suggestions? Send us a message.
            We would love to hear from you.
          </p>

          <div className="contact-detail">
            <Email />
            <div>
              <h3>Email</h3>
              <p>info@skillbridge.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <Phone />
            <div>
              <h3>Phone</h3>
              <p>+91 9876543210</p>
            </div>
          </div>

          <div className="contact-detail">
            <LocationOn />
            <div>
              <h3>Location</h3>
              <p>India</p>
            </div>
          </div>

          <div className="contact-detail">
            <AccessTime />
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
            />

            <label>Subject</label>
            <input
              type="text"
              placeholder="Enter message subject"
              required
            />

            <label>Your Message</label>
            <textarea
              rows="5"
              placeholder="Write your message here..."
              required
            />

            <button type="submit">
              Send Message <Send />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
