import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Scholarships from './pages/Scholarships.jsx';
import Eligibility from './pages/Eligibility.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import About from './pages/About.jsx';
import Dashboard from './pages/Dashboard.jsx';

import NotFound from './NotFound.jsx';
import { SavedScholarshipsProvider } from './context/SavedScholarshipsContext.jsx';
import SavedScholarships from './pages/SavedScholarships.jsx';
import Admin from './pages/Admin.jsx';
import { ScholarshipsProvider } from './context/ScholarshipsContext.jsx';
import StudentProfile from './pages/StudentProfile.jsx';


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {

  return (
  <SavedScholarshipsProvider>
    <ScholarshipsProvider>
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/scholarships" element={<Scholarships />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/about" element={<About />} />
        <Route path="/eligibility" element={<Eligibility />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/saved" element={<SavedScholarships />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<StudentProfile />} />
      </Routes>

      <Footer />
    </BrowserRouter>
    </ScholarshipsProvider>
  </SavedScholarshipsProvider>
);
}
