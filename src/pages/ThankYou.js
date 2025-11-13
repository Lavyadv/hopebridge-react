import React from "react";
import { Link } from "react-router-dom";

function ThankYou() {
  return (
    <div className="thankyou-wrapper">
      <div className="thankyou-container fade-in">
        <div className="thankyou-icon">✓</div>
        <img src="/assets/thankyou.png" alt="Thank you" className="thankyou-img" />
        <h1>Thank You for Your Support!</h1>
        <p className="thankyou-message">
          Your generous donation means the world to HopeBridge and the children we serve. 
          Together, we are making a real difference in the lives of those who need it most.
        </p>
        <p className="thankyou-submessage">
          Your contribution helps us provide education, healthcare, nutrition, and emotional support 
          to children in need. Every dollar brings us closer to our mission of giving every child a chance.
        </p>
        <div className="thankyou-actions">
          <Link className="btn btn-primary" to="/">🏠 Go Back Home</Link>
          <Link className="btn btn-outline" to="/about">📖 Learn More</Link>
        </div>
      </div>
    </div>
  );
}

export default ThankYou;
