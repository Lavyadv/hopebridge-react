import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-content">
          <h1>About HopeBridge</h1>
          <p>Transforming lives, one child at a time</p>
        </div>
      </section>

      <main className="container fade-in" style={{ marginTop: "40px" }}>
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">Our Story</h2>
            <p className="about-description">
              HopeBridge was founded in 2009 with a simple yet powerful mission: to provide hope and opportunities 
              for children who have faced adversity. What started as a small community initiative has grown into a 
              comprehensive care facility serving over 200 children annually.
            </p>
            <p className="about-description">
              We believe every child deserves to grow up loved, safe, and ready to chase their dreams. Our dedicated 
              team of caregivers, educators, healthcare professionals, and volunteers work tirelessly to create a 
              nurturing environment where children can heal, learn, and thrive.
            </p>
          </div>
          <div className="about-image">
            <img src="/assets/handshake.png" alt="HopeBridge" className="about-img" />
          </div>
        </div>

        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🏠</div>
            <h3>Safe Shelter</h3>
            <p>We provide a secure, loving home environment where children can feel safe and protected.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">📚</div>
            <h3>Quality Education</h3>
            <p>Every child receives access to quality education with personalized attention and support.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🏥</div>
            <h3>Healthcare</h3>
            <p>Comprehensive healthcare services including regular checkups, emergency care, and counseling.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">❤️</div>
            <h3>Emotional Support</h3>
            <p>Dedicated counselors provide emotional support and trauma recovery services.</p>
          </div>
        </div>

        <div className="team-section">
          <h2 className="section-heading">Our Team</h2>
          <div className="team-grid">
            <div className="team-card">
              <img src="/assets/children teacher.png" alt="Education Team" className="team-image" />
              <h3>Education Team</h3>
              <p>Our dedicated teachers work with a 1:10 ratio to ensure personalized attention for every child.</p>
            </div>
            <div className="team-card">
              <img src="/assets/children doctor.png" alt="Healthcare Team" className="team-image" />
              <h3>Healthcare Team</h3>
              <p>Doctors and counselors provide comprehensive physical and emotional care for all children.</p>
            </div>
            <div className="team-card">
              <img src="/assets/children volunteer.png" alt="Volunteers" className="team-image" />
              <h3>Volunteers</h3>
              <p>Over 500 compassionate volunteers contribute their time and skills to support our mission.</p>
            </div>
          </div>
        </div>

        <div className="cta-section" style={{ marginTop: "60px" }}>
          <div className="cta-content">
            <h2>Join Our Mission</h2>
            <p>Be part of the change. Your support can transform a child's life forever.</p>
            <div className="cta-buttons">
              <Link className="btn btn-cta-primary" to="/donate">💝 Donate Now</Link>
              <Link className="btn btn-cta-secondary" to="/volunteer">🤝 Become a Volunteer</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default About;
