export interface Destination {
  id: string;
  name: string;
  image: string;
  description: string;
  benefits: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  course: string;
  university: string;
  country: string;
  text: string;
  image: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
