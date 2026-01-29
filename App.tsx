import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ConfigProvider } from './context/ConfigContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Waitlist } from './components/Waitlist';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { SectionErrorBoundary } from './components/ErrorBoundary';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Main Landing Page Layout
const LandingPage = () => (
  <>
    <Navbar />
    <main>
      <SectionErrorBoundary name="hero-module">
        <Hero />
      </SectionErrorBoundary>
      
      <SectionErrorBoundary name="intro-module">
        <Intro />
      </SectionErrorBoundary>
      
      <SectionErrorBoundary name="features-module">
        <Features />
      </SectionErrorBoundary>
      
      <SectionErrorBoundary name="how-it-works-module">
        <HowItWorks />
      </SectionErrorBoundary>
      
      <SectionErrorBoundary name="waitlist-module">
        <Waitlist />
      </SectionErrorBoundary>
      
      <SectionErrorBoundary name="final-cta-module">
        <FinalCTA />
      </SectionErrorBoundary>
    </main>
    <Footer />
  </>
);

function App() {
  return (
    <ConfigProvider>
      <HashRouter>
        <div className="min-h-screen bg-[#050507] text-white selection:bg-amazon-orange selection:text-white">
          <ScrollToTop />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </div>
      </HashRouter>
    </ConfigProvider>
  );
}

export default App;