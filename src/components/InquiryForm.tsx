import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { cn } from '../lib/utils';

interface InquiryFormProps {
  className?: string;
  title?: string;
  compact?: boolean;
}

export function InquiryForm({ className, title = "Book Free Consultation", compact = false }: InquiryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    destination: '',
    qualification: '',
    intake: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! Our counselors will contact you shortly.');
  };

  return (
    <div className={cn("bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-slate-100", className)}>
      <h3 className="text-2xl font-bold text-brand-navy mb-6">{title}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className={cn("grid gap-4", compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2")}>
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Phone Number"
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <input
            type="text"
            placeholder="Your City"
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
          />
          <select
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all bg-white"
            onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
          >
            <option value="">Preferred Destination</option>
            <option value="usa">USA</option>
            <option value="canada">Canada</option>
            <option value="uk">UK</option>
            <option value="australia">Australia</option>
            <option value="other">Other</option>
          </select>
          <select
            required
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all bg-white"
            onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
          >
            <option value="">Current Qualification</option>
            <option value="12th">12th Standard</option>
            <option value="bachelors">Bachelors Degree</option>
            <option value="masters">Masters Degree</option>
            <option value="other">Other</option>
          </select>
        </div>
        <textarea
          placeholder="Your Message (Optional)"
          rows={3}
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all"
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        ></textarea>
        <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
          Submit Inquiry <Send size={18} />
        </button>
      </form>
    </div>
  );
}
