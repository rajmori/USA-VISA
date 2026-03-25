import React from 'react';
import { motion } from 'motion/react';
import { InquiryForm } from './InquiryForm';

export function Hero() {
  return (
    <section className="relative bg-slate-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>

      <div className="section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1.5 bg-brand-blue/10 text-brand-blue rounded-full text-sm font-bold tracking-wide uppercase">
              Trusted by 10,000+ Students
            </div>
            <h1 className="heading-xl">
              Your Trusted Partner for <span className="text-brand-blue">Studying Abroad</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Get expert support for university admissions, student visas, SOPs, documentation, and interview preparation for the USA, Canada, UK, Australia, and more.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary">Book Free Consultation</button>
              <button className="btn-outline">Explore Destinations</button>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-slate-200">
              <div>
                <div className="text-3xl font-bold text-brand-navy">15+</div>
                <div className="text-sm text-slate-500">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-brand-navy">98%</div>
                <div className="text-sm text-slate-500">Visa Success</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-brand-navy">500+</div>
                <div className="text-sm text-slate-500">Partner Unis</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <InquiryForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
