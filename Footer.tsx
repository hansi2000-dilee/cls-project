import React from 'react';
import { Leaf, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';

const benefits = [
  {
    icon: '🌿',
    title: 'Natural Ingredients',
    desc: 'Pure botanical extracts'
  },
  {
    icon: '👨‍⚕️',
    title: 'Derm-Inspired',
    desc: 'Scientifically proven'
  },
  {
    icon: '🚚',
    title: 'Fast Delivery',
    desc: 'Islandwide coverage'
  },
  {
    icon: '💳',
    title: 'Cash on Delivery',
    desc: 'Pay when you receive'
  }
];

export const Benefits = () => {
  return (
    <section className="py-16 bg-white/30">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-white/60 border border-white rounded-2xl flex gap-4 items-start shadow-sm"
            >
              <div className="w-10 h-10 rounded-lg bg-brand-warm-grey flex items-center justify-center text-xl">
                {benefit.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-ebony mb-1">{benefit.title}</h4>
                <p className="text-xs text-neutral-500 leading-tight">
                  {benefit.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
