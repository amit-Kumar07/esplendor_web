export interface Project {
  id: string;
  title: string;
  slug: string;
  location: string;
  tagline: string;
  description: string;
  area: string;
  bedrooms: number;
  bathrooms: number;
  priceGuide: string;
  status: 'Ready to Move' | 'Under Construction' | 'Private Commission';
  heroImage: string;
  gallery: string[];
  features: string[];
  architecturalHighlights: string[];
}

export interface PillarItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag?: string;
  coordinates?: string;
  specs?: { label: string; detail: string }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  tag?: string;
  highlight?: string;
}

export interface SocialPost {
  id: string;
  image: string;
  caption: string;
  likes: number;
  url: string;
  location?: string;
  tag?: string;
  date?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  interestedProject: string;
  budgetRange: string;
  message: string;
  preferredDate?: string;
}
