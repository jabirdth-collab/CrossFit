export interface Program {
  id: string;
  title: string;
  description: string;
  accentTitle?: string;
  features: string[];
  duration: string;
  intensity: 'Medium' | 'High' | 'Extreme';
  iconName: string; // Used to dynamically map Lucide icon names
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  certifications: string[];
  experience: string;
  image: string;
  avatarUrl?: string;
  instagram?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  type: 'Google Review' | 'Verified Member';
  initials: string;
  avatarColor: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  popular: boolean;
  ctaText: string;
  neonBorder?: boolean;
}

export interface TransformationStory {
  id: string;
  name: string;
  age: number;
  program: string;
  timeframe: string;
  beforeWeight: string;
  afterWeight: string;
  achievement: string;
  quote: string;
  statHeading: string;
  statValue: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  brand: string;
  rating: string;
  specs: string[];
}
