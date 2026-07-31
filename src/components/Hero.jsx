import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const sliderImages = [
  '/hero-bg.png',
  'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${sliderImages[currentImageIndex]}')` }}
          />
        </AnimatePresence>
        
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-black/20 to-transparent"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 pt-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-lux-gold font-medium tracking-[0.3em] uppercase mb-4 text-sm md:text-base">
            Premium Interior Design
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-zinc-100 mb-6 leading-tight max-w-4xl font-sans"
        >
          Design Beyond <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-lux-gold to-yellow-200 font-light italic">Expectations</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl font-light"
        >
          Elevating spaces with timeless elegance and bespoke craftsmanship. Discover the art of luxurious living with Aarish Interiors.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            to="/portfolio"
            className="group flex items-center justify-center gap-2 bg-lux-gold text-zinc-950 px-8 py-4 rounded-full font-semibold hover:bg-yellow-600 transition-all duration-300 shadow-lg shadow-lux-gold/10"
          >
            Explore Projects
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
          <Link
            to="/contact"
            className="flex items-center justify-center px-8 py-4 rounded-full font-semibold border border-zinc-500 text-zinc-100 hover:bg-zinc-800 transition-all duration-300"
          >
            Book a Consultation
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-24 flex gap-3 z-10">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-12 h-1 rounded-full transition-all duration-300 ${
              index === currentImageIndex ? 'bg-lux-gold' : 'bg-zinc-500 hover:bg-zinc-400'
            }`}
          />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-zinc-500 text-xs tracking-widest uppercase mb-2">Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-zinc-500 to-transparent"
        />
      </motion.div>
    </div>
  );
};

export default Hero;
