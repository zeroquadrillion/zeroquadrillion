export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  video?: string;
  year: string;
  description: string;
  client: string;
  role: string;
  scope: string[];
  gallery: string[];
  linkText?: string;
  testimonial?: {
    quote: string;
    author?: string;
    role?: string;
  };
}

export interface Service {
  id: string;
  title: string;
  index: string;
  description: string;
  subservices: string[];
  quote?: {
    text: string;
    author?: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  author?: string;
  role?: string;
  avatar: string;
}

export interface JournalItem {
  id: string;
  title: string;
  image: string;
  category: string;
  date: string;
  hasOverlay?: boolean;
}

