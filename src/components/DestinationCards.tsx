import React from 'react';
import { motion } from 'motion/react';
import { DESTINATIONS } from '../constants';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DestinationCards() {
  return (
    <section className="section-padding">
      <div className="text-center space-y-4 mb-16">
        <h2 className="heading-lg">Popular Study Destinations</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Explore the world's best education hubs and find the perfect country that aligns with your career aspirations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {DESTINATIONS.map((dest, index) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img 
                src={dest.image} 
                alt={dest.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent flex flex-col justify-end p-6 text-white">
              <h3 className="text-xl font-bold mb-2">{dest.name}</h3>
              <p className="text-sm text-slate-200 mb-4 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {dest.description}
              </p>
              <Link 
                to={`/destinations/${dest.id}`}
                className="flex items-center gap-2 text-sm font-semibold text-brand-blue group-hover:text-white transition-colors"
              >
                Learn More <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
