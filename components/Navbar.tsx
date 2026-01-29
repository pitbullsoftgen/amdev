import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useConfig } from '../context/ConfigContext';

const NavbarLogo = () => (
  <div className="flex items-center select-none">
     <img 
       src="https://raw.githubusercontent.com/pitbullsoftgen/amdev/refs/heads/main/images/logo.png"
       alt="Amazon Wave"
       className="h-12 w-auto object-contain hover:brightness-110 transition-all duration-300 drop-shadow-[0_0_15px_rgba(255,153,0,0.3)]"
     />
  </div>
);

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { startNowUrl } = useConfig();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleStartNow = () => {
    window.location.href = startNowUrl;
  };

  const handleNavClick = () => {
    // If we're already on the home path, ensure we scroll to top to simulate a fresh redirect
    if (location.pathname === '/' || location.pathname === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-[#050507]/90 backdrop-blur-xl border-b border-white/5' : 'bg-transparent pt-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <Link to="/" onClick={handleNavClick} className="flex items-center cursor-pointer">
            <NavbarLogo />
          </Link>

          {/* Desktop Links - Redirect home as requested */}
          <div className="hidden md:flex items-center space-x-12">
            {['Rewards', 'How it Works', 'Benefits'].map((item) => (
              <Link
                key={item}
                to="/"
                onClick={handleNavClick}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300 tracking-wide"
              >
                {item}
              </Link>
            ))}
            
            <button 
              onClick={handleStartNow}
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-medium backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-105"
            >
              Start Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute w-full bg-[#050507] border-b border-white/10 animate-in slide-in-from-top-5 duration-200">
          <div className="px-6 py-8 space-y-4">
            {['Rewards', 'How it Works', 'Benefits'].map((item) => (
              <Link
                key={item}
                to="/"
                onClick={handleNavClick}
                className="block text-lg font-medium text-gray-300 hover:text-amazon-orange transition-colors"
              >
                {item}
              </Link>
            ))}
            <button 
              onClick={handleStartNow}
              className="w-full mt-4 px-6 py-4 rounded-xl bg-gradient-to-r from-amazon-orange to-orange-500 text-white font-bold text-lg shadow-lg shadow-orange-500/20"
            >
              Start Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};