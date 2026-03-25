import React from 'react';
import { CheckCircle2, Target, Eye, Award, Users, Globe } from 'lucide-react';

export function About() {
  return (
    <main>
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="heading-xl">Empowering Students to <span className="text-brand-blue">Study Globally</span></h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                GlobalPath Study Abroad Consultancy was founded with a single mission: to provide transparent, expert, and personalized guidance to students aspiring for international education.
              </p>
              <p className="text-slate-600">
                With over 15 years of experience, we have successfully guided thousands of students to their dream universities across the USA, Canada, UK, Australia, and Europe. Our team of certified counselors understands that every student's journey is unique.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center text-brand-blue">
                    <Award size={20} />
                  </div>
                  <span className="font-bold text-brand-navy">Certified Experts</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-blue/10 rounded-lg flex items-center justify-center text-brand-blue">
                    <Users size={20} />
                  </div>
                  <span className="font-bold text-brand-navy">10k+ Students</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team"
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="text-3xl font-bold text-brand-blue">98%</div>
                <div className="text-sm text-slate-500 font-semibold">Visa Success Ratio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="p-8 bg-brand-navy text-white rounded-3xl space-y-4">
            <Target className="text-brand-blue" size={40} />
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="text-slate-300 leading-relaxed">
              To simplify the complex process of overseas education and provide students with the most accurate, up-to-date, and ethical guidance to help them achieve their global career aspirations.
            </p>
          </div>
          <div className="p-8 bg-brand-blue text-white rounded-3xl space-y-4">
            <Eye size={40} />
            <h2 className="text-2xl font-bold">Our Vision</h2>
            <p className="text-blue-100 leading-relaxed">
              To be the most trusted and student-centric global education consultancy, recognized for our integrity, expertise, and commitment to student success worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-slate-50">
        <div className="text-center space-y-4 mb-16">
          <h2 className="heading-lg">Why Students Trust Us</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We go beyond just applications. We build careers and futures.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Personalized Counseling', desc: 'One-on-one sessions to understand your unique profile and goals.' },
            { title: 'Direct University Tie-ups', desc: 'Official partners with 500+ top-ranked universities globally.' },
            { title: 'Expert Visa Guidance', desc: 'Specialized documentation and mock interview preparation.' },
            { title: 'End-to-End Support', desc: 'From test prep to pre-departure and post-arrival assistance.' },
            { title: 'Transparent Process', desc: 'Complete clarity on costs, timelines, and requirements.' },
            { title: 'High Success Rate', desc: 'Consistently maintaining one of the highest visa success rates in the industry.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-4">
              <CheckCircle2 className="text-brand-teal shrink-0" size={24} />
              <div>
                <h4 className="font-bold text-brand-navy mb-2">{item.title}</h4>
                <p className="text-sm text-slate-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
