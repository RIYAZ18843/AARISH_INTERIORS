import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-20 px-6 md:px-12">
      <div className="container mx-auto max-w-6xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-lux-gold font-medium tracking-[0.2em] uppercase mb-4 text-sm">
              Get in Touch
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-zinc-100 mb-8 font-sans">
              Let's create <br />
              <span className="italic font-light text-zinc-500">something extraordinary.</span>
            </h1>
            
            <div className="space-y-10 mt-12">
              <div className="flex items-start gap-4">
                <MapPin className="text-lux-gold mt-1" size={24} />
                <div>
                  <h4 className="text-xl font-medium text-zinc-100 mb-2">Our Studio</h4>
                  <p className="text-zinc-400 font-light">123 Design Avenue, Suite 400<br />New York, NY 10001</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="text-lux-gold mt-1" size={24} />
                <div>
                  <h4 className="text-xl font-medium text-zinc-100 mb-2">Call Us</h4>
                  <p className="text-zinc-400 font-light">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail className="text-lux-gold mt-1" size={24} />
                <div>
                  <h4 className="text-xl font-medium text-zinc-100 mb-2">Email</h4>
                  <p className="text-zinc-400 font-light">hello@aarishinteriors.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Premium Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-zinc-900 p-10 md:p-14 rounded-3xl shadow-2xl border border-zinc-800"
          >
            <h3 className="text-2xl font-semibold text-zinc-100 mb-8">Send a Message</h3>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              
              <div className="relative">
                <input 
                  type="text" 
                  id="name"
                  className="peer w-full border-b border-zinc-700 bg-transparent py-2 text-zinc-100 focus:outline-none focus:border-lux-gold transition-colors placeholder-transparent" 
                  placeholder="Your Name"
                  required
                />
                <label htmlFor="name" className="absolute left-0 top-[-14px] text-xs font-medium text-zinc-500 transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-focus:top-[-14px] peer-focus:text-xs peer-focus:text-lux-gold">
                  Your Name
                </label>
              </div>

              <div className="relative">
                <input 
                  type="email" 
                  id="email"
                  className="peer w-full border-b border-zinc-700 bg-transparent py-2 text-zinc-100 focus:outline-none focus:border-lux-gold transition-colors placeholder-transparent" 
                  placeholder="Your Email"
                  required
                />
                <label htmlFor="email" className="absolute left-0 top-[-14px] text-xs font-medium text-zinc-500 transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-focus:top-[-14px] peer-focus:text-xs peer-focus:text-lux-gold">
                  Your Email
                </label>
              </div>

              <div className="relative pt-4">
                <textarea 
                  id="message"
                  rows="4"
                  className="peer w-full border-b border-zinc-700 bg-transparent py-2 text-zinc-100 focus:outline-none focus:border-lux-gold transition-colors placeholder-transparent resize-none" 
                  placeholder="Tell us about your project"
                  required
                ></textarea>
                <label htmlFor="message" className="absolute left-0 top-[-10px] text-xs font-medium text-zinc-500 transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-focus:top-[-10px] peer-focus:text-xs peer-focus:text-lux-gold">
                  Tell us about your project
                </label>
              </div>

              <button 
                type="submit"
                className="w-full bg-lux-gold text-zinc-950 py-4 rounded-full font-semibold hover:bg-yellow-600 transition-colors shadow-lg hover:shadow-lux-gold/20 mt-4"
              >
                Submit Request
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
