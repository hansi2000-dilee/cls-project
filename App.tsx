import React from 'react';
import { motion } from 'motion/react';
import { Button } from './Benefits';

const products = [
  {
    id: 1,
    name: 'Mineral Purifying Cleanser',
    desc: 'Deeply cleanses without stripping natural oils.',
    price: '$32.00',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Hydrating Ocean Mist',
    desc: 'Instant refreshment with marine botanical Extracts.',
    price: '$28.00',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Evening Repair Serum',
    desc: 'Advanced restoration while you sleep.',
    price: '$58.00',
    image: 'https://images.unsplash.com/photo-1601055283742-ce346b751f91?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Sun Defense Fluid',
    desc: 'Broad spectrum protection with a matte finish.',
    price: '$38.00',
    image: 'https://images.unsplash.com/photo-1556227702-d1e4e7b5c232?q=80&w=800&auto=format&fit=crop'
  }
];

export const Products = () => {
  return (
    <section id="products" className="py-24 bg-brand-warm-grey/50">
      <div className="max-w-7xl mx-auto px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-4 block">Our Collection</span>
            <h2 className="text-5xl font-serif text-brand-ebony">Signature <span className="italic font-light">Products</span></h2>
          </div>
          <Button variant="ghost">View Full Catalog →</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-black/[0.02] border border-white"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-xl mb-1 text-brand-ebony">{product.name}</h3>
                <p className="text-xs text-neutral-500 font-light mb-6 leading-relaxed line-clamp-2">
                  {product.desc}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-brand-dark">{product.price}</span>
                  <Button size="sm" variant="outline">View</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
