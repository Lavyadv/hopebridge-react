import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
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
    </Router>
  );
}

export default App;
