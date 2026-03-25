import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((currentIndex + 1) % TESTIMONIALS.length);
  const prev = () => setCurrentIndex((currentIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="section-padding overflow-hidden">
      <div className="text-center space-y-4 mb-16">
        <h2 className="heading-lg">What Our Students Say</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Hear from our successful students who achieved their dreams of studying abroad with our expert guidance.
        </p>
      </div>

      <div className="max-w-4xl mx-auto relative px-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 relative"
          >
            <Quote className="absolute top-8 right-8 text-brand-blue/10" size={120} />
            
            <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
              <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-4 border-brand-blue/10">
                <img 
                  src={TESTIMONIALS[currentIndex].image} 
                  alt={TESTIMONIALS[currentIndex].name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4 text-center md:text-left">
                <p className="text-lg md:text-xl text-slate-700 italic leading-relaxed">
                  "{TESTIMONIALS[currentIndex].text}"
                </p>
                <div>
                  <h4 className="text-xl font-bold text-brand-navy">{TESTIMONIALS[currentIndex].name}</h4>
                  <p className="text-sm text-brand-blue font-semibold">
                    {TESTIMONIALS[currentIndex].course} at {TESTIMONIALS[currentIndex].university}, {TESTIMONIALS[currentIndex].country}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <button 
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-brand-navy hover:bg-brand-blue hover:text-white transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-brand-navy hover:bg-brand-blue hover:text-white transition-all"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
