import { Destination, Service, Testimonial, FAQ, BlogPost } from './types';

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
  }
];

export const SERVICES: Service[] = [
  {
    id: 'counseling',
    title: 'Career Counseling',
    description: 'Expert guidance to help you choose the right path based on your profile and goals.',
    icon: 'Compass',
    features: [
      'Personalized profile assessment',
      'Career path mapping',
      'University shortlisting'
    ]
  },
  {
    id: 'admission',
    title: 'University Admission',
    description: 'End-to-end support for applications to top global universities.',
    icon: 'GraduationCap',
    features: [
      'Application strategy & review',
      'SOP & LOR editing',
      'Scholarship assistance'
    ]
  },
  {
    id: 'visa',
    title: 'Visa Assistance',
    description: 'Expert documentation and interview prep for high visa success rates.',
    icon: 'FileCheck',
    features: [
      'Document verification',
      'Mock visa interviews',
      'Financial documentation support'
    ]
  },
  {
    id: 'test-prep',
    title: 'IELTS & TOEFL Prep',
    description: 'Comprehensive coaching and mock tests to help you achieve your target scores.',
    icon: 'BookOpen',
    features: [
      'Certified expert trainers',
      'Regular mock tests',
      'Personalized feedback sessions'
    ]
  },
  {
    id: 'finance',
    title: 'Financial Guidance',
    description: 'Support for education loans, scholarships, and financial documentation.',
    icon: 'Banknote',
    features: [
      'Education loan assistance',
      'Scholarship identification',
      'Fund management advice'
    ]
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

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Top 10 Universities in USA for Computer Science',
    excerpt: 'Discover the best institutions in the United States for pursuing your MS in CS, from MIT to Stanford.',
    content: 'Full content here...',
    image: 'https://images.unsplash.com/photo-1523050335102-c32509087440?auto=format&fit=crop&q=80&w=800',
    date: 'March 15, 2026',
    author: 'Admin',
    category: 'Study in USA'
  },
  {
    id: '2',
    title: 'Canada Student Visa Process: A Step-by-Step Guide',
    excerpt: 'Everything you need to know about applying for a Canadian Study Permit in 2026.',
    content: 'Full content here...',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
    date: 'March 10, 2026',
    author: 'Visa Expert',
    category: 'Visa Guide'
  },
  {
    id: '3',
    title: 'IELTS vs TOEFL: Which Test Should You Take?',
    excerpt: 'Comparing the two most popular English proficiency tests to help you decide which one is right for you.',
    content: 'Full content here...',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    date: 'March 5, 2026',
    author: 'Language Trainer',
    category: 'Exam Prep'
  }
];
