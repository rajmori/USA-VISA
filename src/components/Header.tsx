import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, MapPin, Menu, X, GraduationCap } from 'lucide-react';
import { cn } from '../lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Exam Coaching', path: '/exam-coaching' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-brand-navy text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <a href="tel:+919426929743" className="flex items-center gap-2 hover:text-brand-blue transition-colors">
              <Phone size={14} /> +91 94269 29743
            </a>
            <a href="mailto:info@globalpath.com" className="flex items-center gap-2 hover:text-brand-blue transition-colors">
              <Mail size={14} /> info@globalpath.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} /> Ahmedabad, Rajkot, India
          </div>
        </div>
      </div>

      {/* Main Header */}
      <nav className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 bg-white",
        isScrolled ? "shadow-md py-3" : "py-5"
      )}>
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap className="text-brand-blue" size={32} />
            <span className="text-2xl font-bold text-brand-navy tracking-tight">GlobalPath</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "font-medium transition-colors hover:text-brand-blue",
                  location.pathname === link.path ? "text-brand-blue" : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn-primary">
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-brand-navy"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-lg font-medium",
                    location.pathname === link.path ? "text-brand-blue" : "text-slate-600"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/contact" 
                className="btn-primary text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
