import React from 'react';
import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sarah Mendis',
    role: 'Makeup Artist',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    text: 'Switching to Ceylon Skin was the best decision for my sensitive skin. The Evening Repair Serum worked wonders within just two weeks of use. Truly magical!'
  },
  {
    id: 2,
    name: 'Julian Perera',
    role: 'Wellness Coach',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    rating: 5,
    text: 'The mineral cleanser is gentle but effective. I love the minimalist approach and the fact that they use local, natural ingredients sourced sustainably.'
  },
  {
    id: 3,
    name: 'Maya Silva',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    rating: 4,
    text: 'Premium quality across the board. The packaging is as beautiful as the products themselves. Every application feels like a luxury spa experience at home.'
  }
];

export const Reviews = () => {
  const [active, setActive] = React.useState(0);

  const next = () => setActive((prev) => (prev + 1) % reviews.length);
  const prev = () => setActive((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-24 bg-brand-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-brand-accent text-xs font-semibold tracking-[0.2em] uppercase mb-4 block">Kind Words</span>
          <h2 className="text-4xl md:text-5xl font-serif text-brand-taupe italic mb-8">What our Community <br />is Saying</h2>
          
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-brand-taupe/20 flex items-center justify-center hover:bg-brand-taupe hover:text-white transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-brand-taupe/20 flex items-center justify-center hover:bg-brand-taupe hover:text-white transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="relative">
          <Quote size={80} className="absolute -top-10 -left-6 text-brand-taupe/5" />
          
          <div className="relative overflow-hidden h-[340px] md:h-[300px]">
             {reviews.map((review, index) => (
               <motion.div
                 key={review.id}
                 initial={{ opacity: 0, x: 50 }}
                 animate={{ 
                   opacity: active === index ? 1 : 0,
                   x: active === index ? 0 : 50,
                   pointerEvents: active === index ? 'auto' : 'none'
                 }}
                 transition={{ duration: 0.6, ease: 'easeOut' }}
                 className="absolute inset-0 flex flex-col justify-center"
               >
                 <div className="flex gap-1 mb-6">
                   {[...Array(5)].map((_, i) => (
                     <Star 
                       key={i} 
                       size={16} 
                       fill={i < review.rating ? 'currentColor' : 'none'} 
                       className={i < review.rating ? 'text-brand-accent' : 'text-brand-taupe/20'} 
                     />
                   ))}
                 </div>
                 
                 <p className="text-2xl font-serif italic text-brand-taupe mb-8 leading-relaxed">
                   "{review.text}"
                 </p>

                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full overflow-hidden luxury-shadow">
                     <img 
                       src={review.image} 
                       alt={review.name} 
                       className="w-full h-full object-cover"
                       referrerPolicy="no-referrer"
                     />
                   </div>
                   <div>
                     <h4 className="font-semibold text-brand-taupe">{review.name}</h4>
                     <p className="text-xs text-brand-taupe/50 uppercase tracking-widest">{review.role}</p>
                   </div>
                 </div>
               </motion.div>
             ))}
          </div>

          <div className="absolute -bottom-6 left-0 flex gap-2">
            {reviews.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 rounded-full transition-all duration-500 ${active === i ? 'w-8 bg-brand-accent' : 'w-2 bg-brand-taupe/10'}`} 
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
