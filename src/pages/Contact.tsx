import React from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';

export function Contact() {
  return (
    <main>
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h1 className="heading-xl">Contact Us</h1>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Have questions about studying abroad? Reach out to us and our expert counselors will be happy to assist you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-brand-navy">Get in Touch</h2>
                <div className="space-y-4">
                  <div className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy">Phone</h4>
                      <p className="text-slate-600">+91 94269 29743</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy">Email</h4>
                      <p className="text-slate-600">info@globalpath.com</p>
                      <p className="text-slate-600">admissions@globalpath.com</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy">Office Address</h4>
                      <p className="text-slate-600">Ahmedabad, Rajkot, India</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                    <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-navy">Working Hours</h4>
                      <p className="text-slate-600">Mon - Sat: 10:00 AM - 7:00 PM</p>
                      <p className="text-slate-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <InquiryForm title="Send us a Message" />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[450px] w-full bg-slate-200">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.921312345678!2d72.51234567890123!3d23.03456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f123456789%3A0x1234567890abcdef!2sSatellite%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  );
}
