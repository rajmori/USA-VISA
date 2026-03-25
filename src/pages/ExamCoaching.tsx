import React from 'react';
import { CheckCircle2, BookOpen, Users, Clock, Award, Star, ArrowRight, MessageSquare, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { InquiryForm } from '../components/InquiryForm';

export function ExamCoaching() {
  const features = [
    {
      title: 'Expert Faculty',
      description: 'Learn from certified trainers with over 10+ years of experience in English language testing.',
      icon: <Award className="text-brand-blue" size={24} />
    },
    {
      title: 'Personalized Attention',
      description: 'Small batch sizes (max 10-12 students) to ensure individual focus and doubt solving.',
      icon: <Users className="text-brand-blue" size={24} />
    },
    {
      title: 'Flexible Batches',
      description: 'Morning, afternoon, and evening batches available to suit your schedule.',
      icon: <Clock className="text-brand-blue" size={24} />
    },
    {
      title: 'Comprehensive Material',
      description: 'Updated study materials, practice sets, and access to our digital library.',
      icon: <BookOpen className="text-brand-blue" size={24} />
    }
  ];

  const courseDetails = [
    {
      name: 'IELTS',
      fullName: 'International English Language Testing System',
      description: 'The most popular English proficiency test for higher education and global migration.',
      modules: ['Listening', 'Reading', 'Writing', 'Speaking'],
      types: ['Academic', 'General Training'],
      duration: '8-12 Weeks'
    },
    {
      name: 'TOEFL',
      fullName: 'Test of English as a Foreign Language',
      description: 'Widely accepted by American and Canadian universities for academic admissions.',
      modules: ['Reading', 'Listening', 'Speaking', 'Writing'],
      types: ['iBT (Internet-based Test)'],
      duration: '6-10 Weeks'
    }
  ];

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-brand-navy py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:40px_40px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white space-y-6"
            >
              <div className="inline-block px-4 py-1 bg-brand-blue/20 rounded-full text-brand-blue text-sm font-bold uppercase tracking-wider">
                #1 Exam Coaching in Ahmedabad & Rajkot
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Master the <span className="text-brand-blue">IELTS & TOEFL</span> with Confidence
              </h1>
              <p className="text-lg text-slate-300 max-w-xl">
                Achieve your target band score with our expert-led coaching, personalized feedback, and comprehensive mock tests.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  <span className="font-bold">4.9/5 Student Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="text-brand-blue" size={20} />
                  <span className="font-bold">5000+ Students Trained</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <InquiryForm title="Get a Free Demo Class" compact />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">Why Join GlobalPath Coaching?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We provide a result-oriented approach that focuses on your weak areas and builds your strengths.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
                <div className="w-12 h-12 bg-brand-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-3">{feature.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Comparison */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {courseDetails.map((course, index) => (
              <div key={index} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:border-brand-blue transition-colors">
                <div className="bg-brand-navy p-8 text-white">
                  <h3 className="text-4xl font-bold mb-2">{course.name}</h3>
                  <p className="text-brand-blue font-medium text-sm uppercase tracking-widest">{course.fullName}</p>
                </div>
                <div className="p-8 space-y-6">
                  <p className="text-slate-600">{course.description}</p>
                  <div className="space-y-4">
                    <h4 className="font-bold text-brand-navy flex items-center gap-2">
                      <CheckCircle2 className="text-brand-teal" size={20} /> Exam Modules
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {course.modules.map((module, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                          {module}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                    <div>
                      <div className="text-xs text-slate-400 uppercase font-bold mb-1">Duration</div>
                      <div className="font-bold text-brand-navy">{course.duration}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 uppercase font-bold mb-1">Format</div>
                      <div className="font-bold text-brand-navy">{course.types.join(', ')}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching Methodology */}
      <section className="py-20 bg-brand-navy text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">Our Proven <span className="text-brand-blue">Coaching Methodology</span></h2>
              <p className="text-slate-300 text-lg">
                We don't just teach English; we teach you how to crack the exam structure and time management.
              </p>
              <div className="space-y-6">
                {[
                  { title: 'Diagnostic Test', desc: 'We start with a mock test to identify your current level.' },
                  { title: 'Strategy Sessions', desc: 'Learn tips and tricks for each module to save time.' },
                  { title: 'Weekly Mock Tests', desc: 'Real exam-like environment to track your progress.' },
                  { title: 'One-on-One Speaking', desc: 'Personalized speaking sessions with expert feedback.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center shrink-0 font-bold text-sm">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl">{item.title}</h4>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-blue/20 rounded-3xl blur-2xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" 
                alt="Classroom" 
                className="rounded-3xl relative z-10 shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-navy">What Our Students Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Anjali Patel', score: 'IELTS 8.0 Band', text: 'The mock tests were exactly like the real exam. The feedback on my writing helped me jump from 6.5 to 8.0!' },
              { name: 'Karan Shah', score: 'TOEFL 105/120', text: 'Excellent faculty and great study material. The speaking practice sessions gave me the confidence I needed.' },
              { name: 'Meera Desai', score: 'IELTS 7.5 Band', text: 'Flexible batch timings allowed me to manage my job and coaching together. Highly recommended!' }
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-slate-600 italic mb-6">"{t.text}"</p>
                <div>
                  <div className="font-bold text-brand-navy">{t.name}</div>
                  <div className="text-brand-blue text-sm font-bold">{t.score}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-brand-blue rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
            <div className="relative z-10 space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold">Start Your Preparation Today</h2>
              <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                Join our upcoming batch and get a special discount on early registration.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-8 py-4 bg-white text-brand-blue font-bold rounded-xl hover:bg-blue-50 transition-colors flex items-center gap-2">
                  Book Free Demo <ArrowRight size={20} />
                </button>
                <a href="https://wa.me/919426929743" className="px-8 py-4 bg-brand-navy text-white font-bold rounded-xl hover:bg-slate-900 transition-colors flex items-center gap-2">
                  <MessageSquare size={20} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
