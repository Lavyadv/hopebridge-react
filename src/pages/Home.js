import React, { useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  useEffect(() => {
    // Counter animation
    const animateCounters = () => {
      const counters = document.querySelectorAll('.stat-number');
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += increment;
          if (current < target) {
            counter.textContent = Math.floor(current) + (target >= 200 ? '+' : '');
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + (target >= 200 ? '+' : '');
          }
        };

        updateCounter();
      });
    };

    // Scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          if (entry.target.classList.contains('stat-item')) {
            animateCounters();
          }
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content fade-in">
          <h1 className="hero-title">Every Child Deserves a Chance</h1>
          <p className="hero-subtitle">
            Join HopeBridge in transforming lives through education, healthcare, and love. 
            Your support creates lasting change for children in need.
          </p>
          <div className="hero-buttons">
            <Link className="btn btn-primary" to="/donate">
              <span>💝 Donate Now</span>
            </Link>
            <Link className="btn btn-secondary" to="/volunteer">
              <span>🤝 Become a Volunteer</span>
            </Link>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse"></div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item animate-on-scroll">
              <div className="stat-icon">👶</div>
              <div className="stat-number" data-target="200">0</div>
              <div className="stat-label">Children in Care</div>
            </div>
            <div className="stat-item animate-on-scroll">
              <div className="stat-icon">📚</div>
              <div className="stat-number" data-target="15">0</div>
              <div className="stat-label">Years of Service</div>
            </div>
            <div className="stat-item animate-on-scroll">
              <div className="stat-icon">❤️</div>
              <div className="stat-number" data-target="500">0</div>
              <div className="stat-label">Active Volunteers</div>
            </div>
            <div className="stat-item animate-on-scroll">
              <div className="stat-icon">🎯</div>
              <div className="stat-number" data-target="50">0</div>
              <div className="stat-label">Programmes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2 className="section-title">Our Mission</h2>
              <p className="mission-description">
                HopeBridge is dedicated to providing safe shelter, quality education, and comprehensive healthcare 
                to children who need it most. We believe every child deserves love, care, and the opportunity to 
                reach their full potential.
              </p>
              <p className="mission-description">
                Through the generous support of donors and volunteers, we've created a nurturing environment where 
                children can heal, learn, and grow into confident, capable individuals ready to make their mark on the world.
              </p>
              <Link className="btn btn-outline" to="/about">Learn More About Us →</Link>
            </div>
            <div className="mission-image">
              <img src="/assets/handshake.png" alt="HopeBridge Mission" className="mission-img" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-heading">Our Core Values</h2>
          <p className="section-subtitle">
            HopeBridge works to provide safe <strong>shelter</strong>, <strong>education</strong> and <strong>healthcare</strong> to children.
            Your small gift helps create big change.
          </p>

          <div className="cards">
            <div className="card card-hover">
              <div className="card-image-container">
                <img src="/assets/children photo.png" alt="Care" className="card-image" />
                <div className="card-overlay"></div>
              </div>
              <div className="card-content">
                <div className="card-icon">🏠</div>
                <h3>200 Lives in Our Care</h3>
                <p>We provide essential care and support for 200 children, ensuring each one receives personalized attention, love, and a safe place to call home.</p>
              </div>
            </div>

            <div className="card card-hover">
              <div className="card-image-container">
                <img src="/assets/children teacher.png" alt="Education" className="card-image" />
                <div className="card-overlay"></div>
              </div>
              <div className="card-content">
                <div className="card-icon">📖</div>
                <h3>Quality Education</h3>
                <p>With a 1:10 teacher-student ratio, we ensure personalized attention and quality education that prepares children for a bright future.</p>
              </div>
            </div>

            <div className="card card-hover">
              <div className="card-image-container">
                <img src="/assets/children doctor.png" alt="Healthcare" className="card-image" />
                <div className="card-overlay"></div>
              </div>
              <div className="card-content">
                <div className="card-icon">🏥</div>
                <h3>Comprehensive Healthcare</h3>
                <p>Dedicated doctors and counselors provide physical and emotional care, ensuring every child's health and well-being.</p>
              </div>
            </div>

            <div className="card card-hover">
              <div className="card-image-container">
                <img src="/assets/children volunteer.png" alt="Volunteers" className="card-image" />
                <div className="card-overlay"></div>
              </div>
              <div className="card-content">
                <div className="card-icon">🤝</div>
                <h3>Compassionate Volunteers</h3>
                <p>Join our team of 500+ volunteers who dedicate their time and skills to make a real difference in children's lives.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="impact-section">
        <div className="container">
          <div className="impact-content">
            <div className="impact-image">
              <img src="/assets/up-hand.png" alt="Hope and Impact" className="impact-img" />
            </div>
            <div className="impact-text">
              <h2 className="section-heading">Our Impact</h2>
              <p>
                Since 2009, HopeBridge has transformed the lives of over 2,000 children. Our comprehensive programs 
                focus on education, healthcare, nutrition, and emotional well-being.
              </p>
              <ul className="impact-list">
                <li>✓ Quality education provided to 200+ children annually</li>
                <li>✓ Healthcare services including regular checkups and emergency care</li>
                <li>✓ Nutritional meals ensuring healthy growth and development</li>
                <li>✓ Emotional support and trauma recovery counseling</li>
                <li>✓ Life skills training and career guidance programs</li>
                <li>✓ 95% of our children graduate and pursue higher education</li>
              </ul>
              <Link className="btn btn-primary" to="/programmes">Explore Our Programmes →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="container">
          <div className="cta-content">
            <h2>Make a Difference Today</h2>
            <p>Your donation can change a child's life forever. Every contribution, no matter how small, brings us closer to our mission.</p>
            <div className="cta-buttons">
              <Link className="btn btn-cta-primary" to="/donate">💝 Donate Now</Link>
              <Link className="btn btn-cta-secondary" to="/volunteer">🤝 Volunteer</Link>
              <Link className="btn btn-cta-secondary" to="/campaign">📢 Start a Campaign</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
