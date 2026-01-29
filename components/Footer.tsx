import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Footer: React.FC = () => {
  const location = useLocation();

  const handleNavClick = () => {
    if (location.pathname === '/' || location.pathname === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050507] py-12 border-t border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link to="/" onClick={handleNavClick} className="flex items-center gap-2">
             <img 
               src="https://raw.githubusercontent.com/pitbullsoftgen/amdev/refs/heads/main/images/logo.png"
               alt="Amazon Wave"
               className="h-8 w-auto object-contain hover:brightness-110 transition-all duration-300 opacity-80 hover:opacity-100"
             />
          </Link>
          
          <div className="flex gap-8 text-sm text-gray-500 font-sans font-light">
            <Link to="/" onClick={handleNavClick} className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" onClick={handleNavClick} className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/" onClick={handleNavClick} className="hover:text-white transition-colors">Support</Link>
            <Link to="/admin" className="hover:text-amazon-orange transition-colors opacity-30 hover:opacity-100">Admin</Link>
          </div>

          <p className="text-gray-600 text-xs font-mono">
            © 2026 AMAZON WAVE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};