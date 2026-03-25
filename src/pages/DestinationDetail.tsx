import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { DESTINATIONS } from '../constants';
import { CheckCircle2, ArrowRight, GraduationCap, Building2, Wallet, Briefcase } from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';

export function DestinationDetail() {
  const { id } = useParams();
  const destination = DESTINATIONS.find(d => d.id === id);

  if (!destination) {
    return <div className="section-padding text-center">Destination not found.</div>;
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src={destination.image} 
          alt={destination.name}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-navy/60"></div>
        <div className="relative z-10 text-center text-white px-4 space-y-6">
          <h1 className="text-4xl md:text-7xl font-bold tracking-tight">{destination.name}</h1>
          <p className="text-xl text-slate-200 max-w-2xl mx-auto">
            {destination.description}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <h2 className="heading-lg">Why Study in {destination.name.split(' ').pop()}?</h2>
              <p className="text-slate-600 leading-relaxed">
                Choosing to study in {destination.name.split(' ').pop()} is a life-changing decision that offers unparalleled academic excellence and global career prospects. With world-renowned universities and a vibrant multicultural environment, it's a top choice for international students.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {destination.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                    <CheckCircle2 className="text-brand-blue" size={20} />
                    <span className="font-semibold text-brand-navy">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 border border-slate-100 rounded-2xl shadow-sm space-y-4">
                <GraduationCap className="text-brand-blue" size={32} />
                <h3 className="text-xl font-bold">Top Courses</h3>
                <p className="text-sm text-slate-600">STEM, Business, Healthcare, Arts & Design, and Data Science are among the most popular choices.</p>
              </div>
              <div className="p-6 border border-slate-100 rounded-2xl shadow-sm space-y-4">
                <Building2 className="text-brand-blue" size={32} />
                <h3 className="text-xl font-bold">Intakes</h3>
                <p className="text-sm text-slate-600">Major intakes are in September/October and January/February, with some summer intakes in May.</p>
              </div>
              <div className="p-6 border border-slate-100 rounded-2xl shadow-sm space-y-4">
                <Wallet className="text-brand-blue" size={32} />
                <h3 className="text-xl font-bold">Cost of Living</h3>
                <p className="text-sm text-slate-600">Varies by city, but generally ranges from $15,000 to $25,000 per year including accommodation.</p>
              </div>
              <div className="p-6 border border-slate-100 rounded-2xl shadow-sm space-y-4">
                <Briefcase className="text-brand-blue" size={32} />
                <h3 className="text-xl font-bold">Work Rights</h3>
                <p className="text-sm text-slate-600">International students can typically work up to 20 hours per week during term time and full-time during breaks.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl space-y-6">
              <h3 className="text-2xl font-bold text-brand-navy">Visa Overview</h3>
              <p className="text-slate-600 leading-relaxed">
                The student visa process for {destination.name.split(' ').pop()} requires careful documentation and planning. We provide expert guidance on:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2"></div>
                  <span className="text-slate-700">Financial documentation and proof of funds</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2"></div>
                  <span className="text-slate-700">Statement of Purpose (SOP) and Letters of Recommendation (LOR)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2"></div>
                  <span className="text-slate-700">Health insurance and medical requirements</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2"></div>
                  <span className="text-slate-700">Mock visa interviews and preparation</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Sidebar Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <InquiryForm compact title={`Apply for ${destination.name.split(' ').pop()}`} />
              <div className="mt-8 p-6 bg-brand-navy rounded-2xl text-white space-y-4">
                <h4 className="text-lg font-bold">Need Immediate Help?</h4>
                <p className="text-sm text-slate-300">Our senior counselors are available for a quick chat on WhatsApp.</p>
                <a href="https://wa.me/919426929743" className="flex items-center justify-center gap-2 w-full py-3 bg-brand-teal rounded-lg font-bold hover:bg-teal-600 transition-colors">
                  Chat Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
