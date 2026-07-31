import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Portfolio', path: '/portfolio' },
    { title: 'Services', path: '/services' },
    { title: 'About', path: '/about' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/80 backdrop-blur-md shadow-sm border-b border-zinc-800/50 py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 relative z-50">
          <img 
            src="/AARISH_LOGO.jpeg" 
            alt="Aarish Interiors" 
            className="h-10 w-auto object-contain rounded-sm mix-blend-screen"
          />
          <span className="text-xl font-bold tracking-wider text-zinc-100 transition-colors duration-300">
            AARISH
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              to={link.path}
              className="text-sm uppercase tracking-widest font-medium text-zinc-300 transition-colors hover:text-lux-gold"
            >
              {link.title}
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-6 py-2.5 rounded-full text-sm font-semibold transition-all bg-lux-gold text-zinc-950 hover:bg-yellow-600 hover:shadow-lg hover:shadow-lux-gold/20"
          >
            Get an Estimate
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden relative z-50 p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="text-zinc-100" size={24} />
          ) : (
            <Menu className="text-zinc-100" size={24} />
          )}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-0 right-0 h-screen bg-zinc-950 flex flex-col items-center justify-center space-y-8 z-40 md:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-light text-zinc-100 uppercase tracking-widest hover:text-lux-gold transition-colors"
                >
                  {link.title}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-8 px-8 py-4 bg-lux-gold text-zinc-950 rounded-full text-lg tracking-wider font-medium"
              >
                Get an Estimate
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
