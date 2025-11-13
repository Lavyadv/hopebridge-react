import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Programmes from "./pages/Programmes";
import Donate from "./pages/Donate";
import ThankYou from "./pages/ThankYou";
import VolunteerForm from "./pages/VolunteerForm";
import CampaignForm from "./pages/CampaignForm";
import Dashboard from "./pages/Dashboard";
import "./style.css";

function App() {
  useEffect(() => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/programmes" element={<Programmes />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/thankyou" element={<ThankYou />} />
        <Route path="/volunteer" element={<VolunteerForm />} />
        <Route path="/campaign" element={<CampaignForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
