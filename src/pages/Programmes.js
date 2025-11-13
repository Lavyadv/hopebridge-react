import React from "react";
import { Link } from "react-router-dom";

function Programmes() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-content">
          <h1>Our Programmes</h1>
          <p>Comprehensive support for every child's development</p>
        </div>
      </section>

      <main className="container fade-in" style={{ marginTop: "40px" }}>
        <p className="section-subtitle" style={{ marginBottom: "60px" }}>
          At HopeBridge, we offer comprehensive programmes designed to support every aspect of a child's development. 
          From education to healthcare, nutrition to emotional well-being, our programmes ensure that every child 
          receives the care and opportunities they need to thrive.
        </p>

        <div className="programmes-grid">
          <div className="programme-card">
            <div className="programme-image">
              <img src="/assets/children teacher.png" alt="Education" />
            </div>
            <div className="programme-content">
              <div className="programme-icon">📚</div>
              <h3>Education Support</h3>
              <p>Comprehensive education programme ensuring every child has access to quality learning opportunities. 
              We provide school fees, books, uniforms, and educational materials with personalized tutoring.</p>
              <ul className="programme-features">
                <li>✓ School fees and educational materials</li>
                <li>✓ Personalized tutoring sessions</li>
                <li>✓ Computer and technology training</li>
                <li>✓ Career guidance and counseling</li>
              </ul>
            </div>
          </div>

          <div className="programme-card">
            <div className="programme-image">
              <img src="/assets/children photo.png" alt="Nutrition" />
            </div>
            <div className="programme-content">
              <div className="programme-icon">🍎</div>
              <h3>Nutrition Program</h3>
              <p>Healthy nutrition is fundamental to a child's growth. Our programme provides three balanced meals daily, 
              nutritional supplements, and regular health monitoring to ensure every child receives proper nutrition.</p>
              <ul className="programme-features">
                <li>✓ Three balanced meals daily</li>
                <li>✓ Nutritional supplements</li>
                <li>✓ Regular health monitoring</li>
                <li>✓ Nutrition education workshops</li>
              </ul>
            </div>
          </div>

          <div className="programme-card">
            <div className="programme-image">
              <img src="/assets/children doctor.png" alt="Healthcare" />
            </div>
            <div className="programme-content">
              <div className="programme-icon">🏥</div>
              <h3>Healthcare Services</h3>
              <p>Comprehensive healthcare including regular medical checkups, emergency care, vaccinations, dental care, 
              and access to specialized medical services when needed.</p>
              <ul className="programme-features">
                <li>✓ Regular health checkups</li>
                <li>✓ Emergency medical care</li>
                <li>✓ Vaccination programmes</li>
                <li>✓ Dental and vision care</li>
              </ul>
            </div>
          </div>

          <div className="programme-card">
            <div className="programme-image">
              <img src="/assets/children volunteer.png" alt="Counseling" />
            </div>
            <div className="programme-content">
              <div className="programme-icon">💙</div>
              <h3>Emotional Support & Counseling</h3>
              <p>Emotional well-being is crucial for development. Our counseling programme provides individual and group 
              therapy sessions, trauma recovery support, and life skills training.</p>
              <ul className="programme-features">
                <li>✓ Individual counseling sessions</li>
                <li>✓ Group therapy and support</li>
                <li>✓ Trauma recovery programmes</li>
                <li>✓ Life skills training</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="cta-section" style={{ marginTop: "60px" }}>
          <div className="cta-content">
            <h2>Support Our Programmes</h2>
            <p>Your donation helps us continue providing these essential programmes to children in need.</p>
            <div className="cta-buttons">
              <Link className="btn btn-cta-primary" to="/donate">💝 Donate Now</Link>
              <Link className="btn btn-cta-secondary" to="/campaign">📢 Start a Campaign</Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Programmes;
