import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2 text-white">
            <GraduationCap className="text-brand-blue" size={32} />
            <span className="text-2xl font-bold tracking-tight">GlobalPath</span>
          </Link>
          <p className="text-sm leading-relaxed">
            Your trusted partner for overseas education and student visa consultancy. We help you achieve your dreams of studying at top global universities.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-blue transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-brand-blue transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-brand-blue transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-brand-blue transition-colors"><Linkedin size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
            <li><Link to="/destinations" className="hover:text-white transition-colors">Study Destinations</Link></li>
            <li><Link to="/testimonials" className="hover:text-white transition-colors">Success Stories</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Destinations */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Destinations</h3>
          <ul className="space-y-4 text-sm">
            <li><Link to="/destinations/usa" className="hover:text-white transition-colors">Study in USA</Link></li>
            <li><Link to="/destinations/canada" className="hover:text-white transition-colors">Study in Canada</Link></li>
            <li><Link to="/destinations/uk" className="hover:text-white transition-colors">Study in UK</Link></li>
            <li><Link to="/destinations/australia" className="hover:text-white transition-colors">Study in Australia</Link></li>
            <li><Link to="/destinations/germany" className="hover:text-white transition-colors">Study in Germany</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="text-brand-blue shrink-0" size={18} />
              <span>Ahmedabad, Rajkot, India</span>
            </li>
            <li className="flex gap-3">
              <Phone className="text-brand-blue shrink-0" size={18} />
              <span>+91 94269 29743</span>
            </li>
            <li className="flex gap-3">
              <Mail className="text-brand-blue shrink-0" size={18} />
              <span>info@globalpath.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 text-center text-xs">
        <p>&copy; {new Date().getFullYear()} GlobalPath Study Abroad Consultancy. All rights reserved.</p>
      </div>
    </footer>
  );
}
