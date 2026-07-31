import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-20 px-6 md:px-12">
      <div className="container mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-lux-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm">
            Our Story
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-100 mb-6 font-sans">
            Crafting Spaces of <br />
            <span className="italic font-light text-zinc-500">Enduring Beauty</span>
          </h1>
        </motion.div>

        {/* Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative h-[600px] rounded-2xl overflow-hidden group border border-zinc-800"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')` }}
            />
            <div className="absolute inset-0 bg-black/30"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="flex flex-col space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-zinc-100 mb-4">The Aarish Philosophy</h3>
              <p className="text-zinc-400 leading-relaxed font-light text-lg">
                At Aarish Interiors, we believe that your environment profoundly shapes your well-being. Founded on the principles of timeless elegance and functional luxury, our studio has been transforming ordinary spaces into extraordinary living experiences.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold text-zinc-100 mb-4">Uncompromising Quality</h3>
              <p className="text-zinc-400 leading-relaxed font-light text-lg">
                Every material we select, every line we draw, and every texture we introduce is done with meticulous intention. We partner with master craftsmen and source premium materials to ensure our designs not only look magnificent but endure for generations.
              </p>
            </div>

            <div className="pt-8 border-t border-zinc-800">
              <p className="text-lux-gold font-medium italic text-xl">
                "Design is not just what it looks like and feels like. Design is how it works harmoniously with your life."
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default About;
