import React from 'react';
import { Hero } from '../components/Hero';
import { DestinationCards } from '../components/DestinationCards';
import { ServicesSection } from '../components/ServicesSection';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FAQSection } from '../components/FAQSection';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <main>
      <Hero />
      
      {/* Trust Indicators Banner */}
      <section className="bg-brand-navy py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">10k+</div>
            <div className="text-sm text-slate-400 uppercase tracking-widest">Students Guided</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">98%</div>
            <div className="text-sm text-slate-400 uppercase tracking-widest">Visa Success Rate</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">15+</div>
            <div className="text-sm text-slate-400 uppercase tracking-widest">Years Experience</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white mb-2">500+</div>
            <div className="text-sm text-slate-400 uppercase tracking-widest">Partner Universities</div>
          </div>
        </div>
      </section>

      <DestinationCards />
      <ServicesSection />
      <ProcessTimeline />
      <TestimonialsSection />
      <FAQSection />

      {/* Final CTA Banner */}
      <section className="section-padding">
        <div className="bg-brand-blue rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10 space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">Ready to Start Your Global Journey?</h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto">
              Don't let documentation and visa processes hold you back. Our expert counselors are here to guide you every step of the way.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="px-8 py-4 bg-white text-brand-blue font-bold rounded-xl hover:bg-blue-50 transition-colors flex items-center gap-2">
                Book Free Consultation <ArrowRight size={20} />
              </Link>
              <a href="https://wa.me/919426929743" className="px-8 py-4 bg-brand-navy text-white font-bold rounded-xl hover:bg-slate-900 transition-colors">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
