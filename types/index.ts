export interface MenuItem {
  id: string;
  nameEn: string;
  nameCh?: string;
  description: string;
  price: string;
  isSignature?: boolean;
  isVegetarian?: boolean;
  image?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  timing: string;
  price: string;
  priceNote?: string;
  image: string;
  highlights?: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio?: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  source?: string;
  rating?: number;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "interior" | "dishes" | "cocktails" | "experiences";
  width: number;
  height: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface OrderItem {
  item: MenuItem;
  quantity: number;
}
