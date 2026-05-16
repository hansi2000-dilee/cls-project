import React from 'react';
import { motion } from 'motion/react';
import { Button } from './Benefits';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-neutral-200/50">
      <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-block px-3 py-1 bg-brand-neutral text-brand-accent text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-6">
            Natural Skincare Solutions
          </span>
          <h1 className="text-7xl md:text-8xl font-serif text-brand-ebony leading-[0.95] mb-8">
            Reveal Your <br />
            <span className="italic font-light text-brand-accent">Best Skin</span> Naturally.
          </h1>
          <p className="text-lg text-neutral-500 max-w-md leading-relaxed mb-10">
            Personalized skincare solutions designed to help customers find products matched to their unique skin needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button size="lg" className="w-full sm:w-auto">
              Shop Collection
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Get Recommendations
            </Button>
          </div>
        </motion.div>

        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden luxury-shadow">
            <img 
              src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?q=80&w=2000&auto=format&fit=crop" 
              alt="Skincare Aesthetic" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-taupe/20 to-transparent" />
          </div>

          {/* Floating Product Card */}
          <motion.div 
            className="absolute -bottom-10 -left-10 bg-brand-warm-white p-6 rounded-2xl luxury-shadow max-w-[240px] hidden lg:block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-brand-beige overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1594125355930-149999556a93?q=80&w=200&auto=format&fit=crop" 
                  alt="Product" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-serif text-sm">Divine Elixir</h4>
                <p className="text-[10px] text-brand-taupe/50 uppercase tracking-widest">Restoring Oil</p>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">$45.00</span>
              <span className="text-[10px] text-brand-accent bg-brand-accent/10 px-2 py-0.5 rounded-full">Best Seller</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
