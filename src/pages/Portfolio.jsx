import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  { id: 1, title: 'Modern Penthouse', category: 'Residential', img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, title: 'Luxury Villa', category: 'Residential', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, title: 'Corporate HQ', category: 'Commercial', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, title: 'Boutique Hotel', category: 'Hospitality', img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 5, title: 'Minimalist Loft', category: 'Residential', img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 6, title: 'Executive Office', category: 'Commercial', img: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-20 px-6 md:px-12">
      <div className="container mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-lux-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm">
            Our Work
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-100 mb-6 font-sans">
            Selected <span className="italic font-light text-zinc-500">Masterpieces</span>
          </h1>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative h-[450px] overflow-hidden rounded-xl cursor-pointer border border-zinc-800"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${project.img})` }}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/70 transition-colors duration-500" />
              
              <div className="absolute bottom-0 left-0 p-8 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <p className="text-lux-gold text-sm tracking-widest uppercase mb-2">{project.category}</p>
                <h3 className="text-zinc-100 text-2xl font-semibold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Portfolio;
