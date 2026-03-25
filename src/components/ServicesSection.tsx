import React from 'react';
import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';

export function ServicesSection() {
  return (
    <section className="bg-slate-50 section-padding">
      <div className="text-center space-y-4 mb-16">
        <h2 className="heading-lg">Our Comprehensive Services</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          From initial counseling to post-arrival support, we provide end-to-end assistance to ensure your study abroad journey is smooth and successful.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => {
          const IconComponent = (Icons as any)[service.icon];
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
            >
              <div className="w-14 h-14 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {IconComponent && <IconComponent size={28} />}
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {service.description}
              </p>
              {service.id === 'test-prep' && (
                <Link to="/exam-coaching" className="inline-flex items-center gap-1 text-brand-blue text-xs font-bold mt-4 hover:gap-2 transition-all">
                  Learn More <Icons.ChevronRight size={14} />
                </Link>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
