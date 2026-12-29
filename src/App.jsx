import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import WorkPage from './pages/WorkPage';
import CaseStudyPage from './pages/CaseStudyPage';
import ServicesPage from './pages/ServicesPage';
import ProcessPage from './pages/ProcessPage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [page, setPage] = useState('home');
  const [caseStudySlug, setCaseStudySlug] = useState('king-homes-charity');

  const navigateTo = (target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCaseStudy = (slug) => {
    setCaseStudySlug(slug);
    setPage('case-study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EF] text-[#242424]">
      <Navbar activePage={page} navigateTo={navigateTo} />
      <main className="flex-1">
        {page === 'home' && <HomePage navigateTo={navigateTo} openCaseStudy={openCaseStudy} />}
        {page === 'about' && <AboutPage />}
        {page === 'work' && <WorkPage openCaseStudy={openCaseStudy} />}
        {page === 'case-study' && <CaseStudyPage slug={caseStudySlug} navigateTo={navigateTo} />}
        {page === 'services' && <ServicesPage navigateTo={navigateTo} />}
        {page === 'process' && <ProcessPage />}
        {page === 'testimonials' && <TestimonialsPage />}
        {page === 'contact' && <ContactPage />}
      </main>
      <Footer navigateTo={navigateTo} />
    </div>
  );
}
