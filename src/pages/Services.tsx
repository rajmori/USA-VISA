import React from 'react';
import { SERVICES } from '../constants';
import * as Icons from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';

export function Services() {
  return (
    <main>
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h1 className="heading-xl">Our Services</h1>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Comprehensive support for every step of your international education journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => {
              const IconComponent = (Icons as any)[service.icon];
              return (
                <div key={service.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 items-start">
                  <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue shrink-0">
                    {IconComponent && <IconComponent size={32} />}
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-brand-navy">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed">
                      {service.description} We provide detailed guidance on university selection, application processes, and documentation requirements to ensure your profile stands out.
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-sm text-slate-700">
                        <Icons.Check className="text-brand-teal" size={16} /> Personalized profile assessment
                      </li>
                      <li className="flex items-center gap-2 text-sm text-slate-700">
                        <Icons.Check className="text-brand-teal" size={16} /> Document verification and editing
                      </li>
                      <li className="flex items-center gap-2 text-sm text-slate-700">
                        <Icons.Check className="text-brand-teal" size={16} /> Regular follow-ups with universities
                      </li>
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="heading-lg">Not Sure Where to Start?</h2>
            <p className="text-slate-600">
              Our expert counselors are ready to help you navigate the complexities of studying abroad. Book a free one-on-one consultation today.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue font-bold">1</div>
                <div>
                  <h4 className="font-bold">Initial Counseling</h4>
                  <p className="text-sm text-slate-500">Discuss your goals and evaluate your profile.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue font-bold">2</div>
                <div>
                  <h4 className="font-bold">Expert Guidance</h4>
                  <p className="text-sm text-slate-500">Get a customized roadmap for your applications.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue font-bold">3</div>
                <div>
                  <h4 className="font-bold">Success</h4>
                  <p className="text-sm text-slate-500">Secure your admission and visa with confidence.</p>
                </div>
              </div>
            </div>
          </div>
          <InquiryForm />
        </div>
      </section>
    </main>
  );
}
