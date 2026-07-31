import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col space-y-3 mb-2"
          >
            {/* WhatsApp Button */}
            <a
              href="https://wa.me/1234567890" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 p-3 rounded-full shadow-2xl hover:bg-zinc-800 transition-colors group"
            >
              <span className="text-sm font-medium text-zinc-300 group-hover:text-green-500 transition-colors px-2">
                WhatsApp Us
              </span>
              <div className="bg-green-600 p-2 rounded-full text-white">
                <FaWhatsapp size={24} />
              </div>
            </a>

            {/* General Chat Button */}
            <button
              onClick={() => alert("Chat functionality coming soon!")}
              className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 p-3 rounded-full shadow-2xl hover:bg-zinc-800 transition-colors group"
            >
              <span className="text-sm font-medium text-zinc-300 group-hover:text-lux-gold transition-colors px-2">
                Live Chat
              </span>
              <div className="bg-lux-gold p-2 rounded-full text-zinc-950">
                <MessageCircle size={24} />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-lux-gold text-zinc-950 p-4 rounded-full shadow-2xl shadow-lux-gold/20 flex items-center justify-center relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={28} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageCircle size={28} />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Pulse effect when closed */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full border-2 border-lux-gold animate-ping opacity-30"></span>
        )}
      </motion.button>
    </div>
  );
};

export default FloatingContact;
