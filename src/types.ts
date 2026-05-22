export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: string; // Lucide icon identifier
  metrics: string;
  pillars: string[];
  category: "publisher" | "advertiser" | "both";
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  metricLabel: string;
  metricValue: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  image: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  likes: number;
}

export interface TeamMember {
  name: string;
  role: string;
  avatar: string;
  bio: string;
  specialty: string;
  linkedin: string;
  twitter: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface Office {
  city: string;
  country: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  mapEmbedUrl: string;
}
