import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Ruler, Home as HomeIcon, Building2, Star } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-zinc-950">
      <Hero />
      
      {/* Brand Statement Section */}
      <section className="py-24 px-6 md:px-12 bg-zinc-900">
        <div className="container mx-auto text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lux-gold font-medium tracking-[0.2em] uppercase mb-6 text-sm">
              Welcome to Aarish
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-8 font-sans leading-tight">
              Where sophisticated design meets <span className="italic font-light text-zinc-400">impeccable execution.</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed mb-10">
              We specialize in transforming ordinary spaces into extraordinary environments. With a meticulous eye for detail and a passion for timeless aesthetics, our studio creates luxurious interiors tailored to your unique lifestyle.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-zinc-100 font-semibold tracking-wide hover:text-lux-gold transition-colors group">
              Discover Our Philosophy 
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-24 px-6 md:px-12 bg-zinc-950">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <p className="text-lux-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm">Our Expertise</p>
              <h2 className="text-4xl font-bold text-zinc-100">Tailored Services</h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 text-zinc-300 font-medium hover:text-lux-gold transition-colors group border-b border-zinc-700 hover:border-lux-gold pb-1">
              View All Services
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Residential', icon: HomeIcon, desc: 'Bespoke designs for luxury living spaces.' },
              { title: 'Commercial', icon: Building2, desc: 'Inspiring workspaces and retail environments.' },
              { title: 'Space Planning', icon: Ruler, desc: 'Optimizing layouts for harmony and flow.' }
            ].map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="bg-zinc-900 p-10 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-lux-gold/5 transition-all duration-500 group border border-zinc-800 hover:border-lux-gold/30"
                >
                  <Icon size={40} strokeWidth={1.5} className="text-lux-gold opacity-80 group-hover:opacity-100 transition-opacity mb-6" />
                  <h3 className="text-2xl font-semibold text-zinc-100 mb-4">{service.title}</h3>
                  <p className="text-zinc-400 font-light">{service.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 md:px-12 bg-zinc-900 border-y border-zinc-800">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <p className="text-lux-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm">Client Reviews</p>
            <h2 className="text-4xl font-bold text-zinc-100 mb-6">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Jenkins",
                role: "Homeowner",
                text: "Aarish Interiors completely transformed our living space. Their attention to detail and ability to capture our vision while elevating it was truly remarkable. The bespoke furnishings are a daily joy.",
                rating: 5
              },
              {
                name: "Michael Chen",
                role: "CEO, TechFlow",
                text: "We hired Aarish for our new corporate headquarters. They delivered an environment that is both stunningly luxurious and highly functional. Our employees and clients are constantly amazed.",
                rating: 5
              },
              {
                name: "Elena Rodriguez",
                role: "Boutique Owner",
                text: "The team's eye for lighting, texture, and spatial harmony is unmatched. They turned a challenging retail space into an absolute masterpiece that perfectly reflects our brand's luxury identity.",
                rating: 5
              }
            ].map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="bg-zinc-950 p-8 rounded-2xl shadow-xl border border-zinc-800 hover:border-lux-gold/30 transition-all duration-500 relative"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, index) => (
                    <Star key={index} size={18} className="fill-lux-gold text-lux-gold" />
                  ))}
                </div>
                <p className="text-zinc-300 font-light leading-relaxed mb-8 italic">
                  "{review.text}"
                </p>
                <div>
                  <h4 className="text-zinc-100 font-semibold text-lg">{review.name}</h4>
                  <p className="text-lux-gold text-sm font-medium">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section className="py-24 px-6 md:px-12 bg-zinc-900">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <p className="text-lux-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm">Featured Work</p>
            <h2 className="text-4xl font-bold text-zinc-100 mb-6">Recent Masterpieces</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {[
              { img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Modern Penthouse' },
              { img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', title: 'Minimalist Loft' }
            ].map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="group relative h-[500px] overflow-hidden rounded-2xl cursor-pointer"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.img})` }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-transparent group-hover:border-lux-gold/30 m-4 rounded-xl">
                  <span className="text-lux-gold text-3xl font-bold font-sans tracking-wide drop-shadow-lg">{project.title}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/portfolio" className="inline-flex items-center justify-center px-10 py-4 border-2 border-lux-gold text-lux-gold font-semibold rounded-full hover:bg-lux-gold hover:text-zinc-950 transition-colors duration-300">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
