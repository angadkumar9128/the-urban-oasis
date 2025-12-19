
import React from 'react';
import { Section } from '../types';
import { NAV_LINKS, SOCIAL_LINKS } from '../constants';

interface FooterProps {
    onNavigate: (section: Section) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-brown-800 text-cream/90 pt-12 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div>
            <h3 className="text-lg font-poppins font-semibold mb-4 text-white">The Urban Oasis</h3>
            <p className="text-sm font-lora text-cream/70">Eat. Play. Relax. Your everyday escape, crafted with passion and care.</p>
          </div>

          <div>
            <h3 className="text-lg font-poppins font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0,5).map(link => (
                 <li key={link.name}>
                    <button onClick={() => onNavigate(link.name)} className="hover:text-teal-500 transition-colors duration-300 text-sm">
                        {link.name}
                    </button>
                 </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-poppins font-semibold mb-4 text-white">Contact Us</h3>
            <address className="not-italic text-sm space-y-2 text-cream/70">
              <p>123 Oasis Lane, Serenity City</p>
              <p>Email: <a href="mailto:contact@urbanoasis.com" className="hover:text-teal-500">contact@urbanoasis.com</a></p>
              <p>Phone: <a href="tel:+1234567890" className="hover:text-teal-500">(123) 456-7890</a></p>
            </address>
          </div>

          <div>
            <h3 className="text-lg font-poppins font-semibold mb-4 text-white">Newsletter</h3>
            <p className="text-sm mb-3 text-cream/70">Get updates on events and special offers.</p>
            <form className="flex">
              <input type="email" placeholder="Your Email" className="w-full px-3 py-2 text-sm text-brown-800 rounded-l-md focus:outline-none"/>
              <button type="submit" className="bg-teal-500 text-white px-4 py-2 rounded-r-md hover:bg-teal-600 transition-colors">Sign Up</button>
            </form>
          </div>

        </div>

        <div className="mt-10 pt-8 border-t border-brown-600 flex flex-col md:flex-row justify-between items-center text-sm text-cream/60">
          <p>&copy; {new Date().getFullYear()} The Urban Oasis. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {SOCIAL_LINKS.map(social => (
                <a key={social.name} href={social.href} aria-label={social.name} className="hover:text-teal-500 transition-colors">
                    {social.icon}
                </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
