import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const steps = [
  { title: 'Profile Evaluation', desc: 'We analyze your academic and professional background.' },
  { title: 'University Shortlisting', desc: 'Selecting universities that match your goals and budget.' },
  { title: 'Application Support', desc: 'Expert help with SOPs, LORs, and application filing.' },
  { title: 'Offer Letter', desc: 'Securing your admission from your preferred university.' },
  { title: 'Financial Guidance', desc: 'Assistance with loans and financial documentation.' },
  { title: 'Visa Preparation', desc: 'Mock interviews and documentation for visa filing.' },
  { title: 'Departure Support', desc: 'Pre-departure briefing and travel assistance.' }
];

export function ProcessTimeline() {
  return (
    <section className="section-padding">
      <div className="text-center space-y-4 mb-16">
        <h2 className="heading-lg">Our Step-by-Step Process</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          We follow a structured approach to ensure every student gets the best chance of success.
        </p>
      </div>

      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 hidden md:block"></div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex flex-col md:flex-row items-start md:items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 md:text-right w-full">
                <div className={index % 2 === 0 ? 'md:text-left' : 'md:text-right'}>
                  <h3 className="text-xl font-bold text-brand-navy mb-2">{step.title}</h3>
                  <p className="text-slate-600 text-sm">{step.desc}</p>
                </div>
              </div>
              
              <div className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full bg-brand-blue text-white shadow-lg shrink-0">
                <CheckCircle2 size={20} />
              </div>
              
              <div className="flex-1 hidden md:block"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
