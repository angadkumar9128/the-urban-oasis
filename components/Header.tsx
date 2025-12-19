
import React, { useState } from 'react';
import { Section } from '../types';
import { NAV_LINKS } from '../constants';

interface HeaderProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (section: Section) => {
    onNavigate(section);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-cream/80 backdrop-blur-md sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="text-2xl font-bold font-poppins text-brown-800 cursor-pointer" onClick={() => handleNavClick(Section.Home)}>
          The Urban Oasis
        </div>
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.name)}
              className={`font-poppins text-sm font-semibold transition-colors duration-300 ${
                activeSection === link.name
                  ? 'text-teal-500'
                  : 'text-brown-600 hover:text-teal-500'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>
        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-brown-800 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="lg:hidden bg-cream shadow-xl">
          <nav className="flex flex-col items-center px-4 pt-2 pb-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.name)}
                className={`w-full text-center py-2 font-poppins font-semibold transition-colors duration-300 rounded-md ${
                  activeSection === link.name
                    ? 'bg-teal-500 text-white'
                    : 'text-brown-600 hover:bg-teal-100'
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
