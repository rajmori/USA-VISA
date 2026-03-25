import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../constants';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section className="bg-slate-50 section-padding">
      <div className="text-center space-y-4 mb-16">
        <h2 className="heading-lg">Frequently Asked Questions</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Find answers to common questions about studying abroad and student visa processes.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {FAQS.map((faq) => (
          <div 
            key={faq.id}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
          >
            <button
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
            >
              <span className="font-bold text-brand-navy">{faq.question}</span>
              {openId === faq.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            
            <AnimatePresence>
              {openId === faq.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="px-6 pb-4 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
