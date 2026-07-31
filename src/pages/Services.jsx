import React from 'react';
import { motion } from 'framer-motion';
import { Ruler, Palette, Home, Building2 } from 'lucide-react';

const servicesList = [
  {
    title: 'Residential Design',
    desc: 'Transforming houses into luxurious homes tailored to your lifestyle and personal aesthetics.',
    icon: Home,
  },
  {
    title: 'Commercial Spaces',
    desc: 'Creating inspiring and functional workspaces that elevate brand identity and employee well-being.',
    icon: Building2,
  },
  {
    title: 'Space Planning',
    desc: 'Optimizing layouts for maximum flow, functionality, and spatial harmony.',
    icon: Ruler,
  },
  {
    title: 'Custom Furnishings',
    desc: 'Bespoke furniture selection and custom design pieces to perfectly complement your space.',
    icon: Palette,
  }
];

const Services = () => {
  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-20 px-6 md:px-12">
      <div className="container mx-auto">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-20"
        >
          <p className="text-lux-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm">
            Expertise
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-100 mb-6 font-sans">
            Bespoke <span className="italic font-light text-zinc-500">Services</span>
          </h1>
          <p className="text-zinc-400 text-lg font-light leading-relaxed">
            We offer a comprehensive suite of interior design services, from initial conceptualization to final execution, ensuring a seamless and luxurious experience.
          </p>
        </motion.div>

        {/* Services List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {servicesList.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-10 rounded-2xl bg-zinc-900 shadow-xl hover:shadow-2xl hover:shadow-lux-gold/10 transition-all duration-500 border border-zinc-800 hover:border-lux-gold/30"
              >
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-950 text-zinc-400 group-hover:bg-lux-gold group-hover:text-zinc-950 transition-colors duration-500">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-semibold text-zinc-100 mb-4">{service.title}</h3>
                <p className="text-zinc-400 font-light leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-8 overflow-hidden">
                  <div className="w-12 h-px bg-zinc-700 group-hover:w-full group-hover:bg-lux-gold transition-all duration-700"></div>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </div>
  );
};

export default Services;
