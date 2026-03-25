import { Destination, Service, Testimonial, FAQ } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'usa',
    name: 'Study in USA',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800',
    description: 'Home to the world\'s top-ranked universities and diverse career opportunities.',
    benefits: ['Top-tier Universities', 'Flexible Education System', 'OPT Opportunities']
  },
  {
    id: 'canada',
    name: 'Study in Canada',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800',
    description: 'High-quality education with a welcoming culture and strong PR pathways.',
    benefits: ['Affordable Tuition', 'Post-Grad Work Permit', 'Safe Environment']
  },
  {
    id: 'uk',
    name: 'Study in UK',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=800',
    description: 'Rich academic heritage and globally recognized degrees in a shorter duration.',
    benefits: ['World-class Heritage', '2-Year Graduate Route', 'Intensive Courses']
  },
  {
    id: 'australia',
    name: 'Study in Australia',
    image: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=800',
    description: 'Excellent research facilities and a high standard of living in a vibrant setting.',
    benefits: ['Research Excellence', 'Great Lifestyle', 'Part-time Work Rights']
  }
];

export const SERVICES: Service[] = [
  {
    id: 'counseling',
    title: 'Career Counseling',
    description: 'Expert guidance to help you choose the right path based on your profile and goals.',
    icon: 'Compass'
  },
  {
    id: 'admission',
    title: 'University Admission',
    description: 'End-to-end support for applications to top global universities.',
    icon: 'GraduationCap'
  },
  {
    id: 'visa',
    title: 'Visa Assistance',
    description: 'Expert documentation and interview prep for high visa success rates.',
    icon: 'FileCheck'
  },
  {
    id: 'finance',
    title: 'Financial Guidance',
    description: 'Support for education loans, scholarships, and financial documentation.',
    icon: 'Banknote'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    course: 'MS in Computer Science',
    university: 'Northeastern University',
    country: 'USA',
    text: 'The team at GlobalPath made my dream of studying in the USA a reality. Their visa interview prep was exceptional!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: '2',
    name: 'Priya Patel',
    course: 'MBA',
    university: 'University of Toronto',
    country: 'Canada',
    text: 'I was confused about the PR pathways, but GlobalPath provided clear guidance and helped me get into my dream university.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  }
];

export const FAQS: FAQ[] = [
  {
    id: '1',
    question: 'How do I choose the right university?',
    answer: 'We evaluate your academic profile, budget, and career goals to shortlist universities that best fit your requirements.'
  },
  {
    id: '2',
    question: 'What are the requirements for a USA student visa?',
    answer: 'Key requirements include an I-20 from a SEVP-certified school, proof of financial support, and a valid passport.'
  },
  {
    id: '3',
    question: 'Do you provide SOP and LOR guidance?',
    answer: 'Yes, we provide comprehensive support in drafting and refining your Statement of Purpose and Letters of Recommendation.'
  }
];
