import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 pt-20 pb-10 border-t border-zinc-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="/AARISH_LOGO.jpeg" 
                alt="Aarish Interiors" 
                className="h-10 w-auto object-contain rounded-sm mix-blend-screen grayscale opacity-90"
              />
              <span className="text-2xl font-bold tracking-wider text-zinc-100">
                AARISH
              </span>
            </Link>
            <p className="text-zinc-400 font-light leading-relaxed">
              Transforming ordinary spaces into extraordinary environments with timeless elegance and bespoke craftsmanship.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-lux-gold hover:text-zinc-950 transition-colors duration-300">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-lux-gold hover:text-zinc-950 transition-colors duration-300">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-lux-gold hover:text-zinc-950 transition-colors duration-300">
                <FaTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-zinc-100 font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-zinc-400 hover:text-lux-gold transition-colors font-light">Home</Link></li>
              <li><Link to="/portfolio" className="text-zinc-400 hover:text-lux-gold transition-colors font-light">Portfolio</Link></li>
              <li><Link to="/services" className="text-zinc-400 hover:text-lux-gold transition-colors font-light">Services</Link></li>
              <li><Link to="/about" className="text-zinc-400 hover:text-lux-gold transition-colors font-light">About Us</Link></li>
              <li><Link to="/contact" className="text-zinc-400 hover:text-lux-gold transition-colors font-light">Contact</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-zinc-100 font-semibold mb-6 uppercase tracking-wider text-sm">Expertise</h4>
            <ul className="space-y-4">
              <li className="text-zinc-400 hover:text-lux-gold transition-colors font-light cursor-pointer">Residential Design</li>
              <li className="text-zinc-400 hover:text-lux-gold transition-colors font-light cursor-pointer">Commercial Spaces</li>
              <li className="text-zinc-400 hover:text-lux-gold transition-colors font-light cursor-pointer">Space Planning</li>
              <li className="text-zinc-400 hover:text-lux-gold transition-colors font-light cursor-pointer">Custom Furnishings</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-zinc-100 font-semibold mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-lux-gold mt-1 shrink-0" />
                <span className="text-zinc-400 font-light">123 Design Avenue, Suite 400<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-lux-gold shrink-0" />
                <span className="text-zinc-400 font-light">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-lux-gold shrink-0" />
                <span className="text-zinc-400 font-light">hello@aarishinteriors.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 font-light text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Aarish Interiors. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-zinc-500 hover:text-lux-gold cursor-pointer text-sm font-light transition-colors">Privacy Policy</span>
            <span className="text-zinc-500 hover:text-lux-gold cursor-pointer text-sm font-light transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
