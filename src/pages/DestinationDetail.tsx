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

            {id === 'usa' && (
              <div className="space-y-12 pt-8">
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-brand-navy">USA Education System</h2>
                  <p className="text-slate-600 leading-relaxed">
                    The United States has one of the world's most flexible and diverse education systems. It is known for its high standards, cutting-edge research, and wide range of institutions.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-3">
                      <h4 className="font-bold text-brand-blue">Undergraduate Level</h4>
                      <ul className="text-sm text-slate-600 space-y-2">
                        <li>• <strong>Associate Degree:</strong> 2-year program (Community Colleges)</li>
                        <li>• <strong>Bachelor's Degree:</strong> 4-year program (Universities/Colleges)</li>
                      </ul>
                    </div>
                    <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-3">
                      <h4 className="font-bold text-brand-blue">Graduate Level</h4>
                      <ul className="text-sm text-slate-600 space-y-2">
                        <li>• <strong>Master's Degree:</strong> 1-2 year specialized programs</li>
                        <li>• <strong>Doctoral (PhD):</strong> 3-5+ year research-intensive programs</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-5 bg-slate-50 rounded-xl">
                      <h5 className="font-bold text-brand-navy mb-2">Credit System</h5>
                      <p className="text-xs text-slate-500">Courses are measured in credits. Students need a specific number of credits to graduate, allowing for flexible schedules.</p>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-xl">
                      <h5 className="font-bold text-brand-navy mb-2">GPA System</h5>
                      <p className="text-xs text-slate-500">Academic performance is measured on a 4.0 scale (Grade Point Average), which is crucial for scholarships and jobs.</p>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-xl">
                      <h5 className="font-bold text-brand-navy mb-2">Community Colleges</h5>
                      <p className="text-xs text-slate-500">Offer affordable 2-year degrees with "2+2" transfer pathways to top 4-year universities.</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-brand-navy">Intake Seasons</h2>
                    <div className="space-y-4">
                      <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
                        <h4 className="font-bold text-brand-blue mb-1">Fall Intake (August/September)</h4>
                        <p className="text-sm text-slate-600">The primary intake with the most courses and scholarship opportunities.</p>
                      </div>
                      <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
                        <h4 className="font-bold text-brand-blue mb-1">Spring Intake (January/February)</h4>
                        <p className="text-sm text-slate-600">A secondary intake for students who missed the Fall deadline.</p>
                      </div>
                      <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
                        <h4 className="font-bold text-brand-blue mb-1">Summer Intake (May/June)</h4>
                        <p className="text-sm text-slate-600">Limited courses, mostly for short-term or specialized programs.</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-brand-navy">Cost of Education</h2>
                    <div className="p-6 bg-brand-navy text-white rounded-3xl space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Tuition Fees (Annual)</span>
                          <span className="font-bold">$20,000 - $50,000</span>
                        </div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-teal w-3/4"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Living Expenses (Annual)</span>
                          <span className="font-bold">$10,000 - $18,000</span>
                        </div>
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-brand-teal w-1/2"></div>
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 italic">
                        * Costs vary significantly by city, lifestyle, and type of institution (Public vs. Private).
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-brand-navy">Work Opportunities</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="font-bold text-brand-navy mb-2">CPT (Curricular Practical Training)</h4>
                      <p className="text-sm text-slate-600">Allows students to work in jobs directly related to their major while still in school (internships/co-ops).</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="font-bold text-brand-navy mb-2">OPT (Optional Practical Training)</h4>
                      <p className="text-sm text-slate-600">Allows F-1 students to work for 12 months after graduation. STEM students can apply for a 24-month extension.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-brand-navy">USA Student Visa Types</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                      <h4 className="font-bold text-brand-blue mb-2">F-1 Visa</h4>
                      <p className="text-sm text-slate-600">For students attending a full-time academic program at a university, college, or high school.</p>
                    </div>
                    <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                      <h4 className="font-bold text-brand-blue mb-2">J-1 Visa</h4>
                      <p className="text-sm text-slate-600">For students participating in an exchange program, including high school and university study.</p>
                    </div>
                    <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                      <h4 className="font-bold text-brand-blue mb-2">M-1 Visa</h4>
                      <p className="text-sm text-slate-600">For students attending a vocational or other non-academic program in the USA.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-brand-navy">Step-by-Step Application Process</h2>
                  <div className="space-y-4">
                    {[
                      { step: '01', title: 'Apply to SEVP-Approved School', desc: 'Once accepted, the school will issue your I-20 form.' },
                      { step: '02', title: 'Pay SEVIS Fee', desc: 'Pay the I-901 SEVIS fee at least 3 days before your visa interview.' },
                      { step: '03', title: 'Complete DS-160 Form', desc: 'Fill out the online non-immigrant visa application and print the confirmation.' },
                      { step: '04', title: 'Schedule Visa Interview', desc: 'Book your appointment at the nearest US Embassy or Consulate.' },
                      { step: '05', title: 'Attend Interview', desc: 'Present your documents and answer questions about your study plans.' }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="text-3xl font-bold text-brand-blue/30">{item.step}</div>
                        <div>
                          <h4 className="font-bold text-brand-navy mb-1">{item.title}</h4>
                          <p className="text-sm text-slate-600">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-brand-navy p-8 rounded-3xl text-white space-y-8">
                  <h2 className="text-3xl font-bold">Document Checklist for USA Visa</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                    {[
                      'Valid Passport (6 months beyond stay)',
                      'Form I-20 (Certificate of Eligibility)',
                      'DS-160 Confirmation Page',
                      'SEVIS Fee Payment Receipt',
                      'Visa Interview Appointment Letter',
                      'Financial Proof (Bank statements, loans)',
                      'Academic Transcripts & Certificates',
                      'Test Scores (IELTS/TOEFL/GRE/GMAT)'
                    ].map((doc, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="text-brand-teal shrink-0" size={18} />
                        <span className="text-sm text-slate-200">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 border-2 border-dashed border-slate-200 rounded-3xl space-y-6">
                  <h3 className="text-2xl font-bold text-brand-navy">Expert Interview Preparation</h3>
                  <p className="text-slate-600">
                    The visa interview is the most critical part of the USA student visa process. At GlobalPath, we provide specialized mock interview sessions to help you:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h4 className="font-bold text-brand-blue">Confidence Building</h4>
                      <p className="text-sm text-slate-500">Practice answering common questions with clarity and confidence.</p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-brand-blue">Document Organization</h4>
                      <p className="text-sm text-slate-500">Ensure all your documents are organized and ready for presentation.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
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
