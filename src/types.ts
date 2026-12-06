export interface PackageItem {
  id: string;
  name: string;
  details: string;
  price: number; // in ZMW (Kwacha)
  popular?: boolean;
  features?: string[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  packages: PackageItem[];
  tagline?: string;
}

export interface TeamMember {
  name: string;
  alias?: string;
  role: string;
  bio: string;
  focus: string;
  initials: string;
  iconType: 'camera' | 'director';
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'weddings' | 'traditional' | 'events' | 'portraits' | 'videography';
  categoryLabel: string;
  matchedPackage?: string;
  matchedPackageId?: string;
  description: string;
  aspectRatio?: 'portrait' | 'landscape' | 'square';
  location?: string;
  imageUrl?: string;
  shotSpecs?: string[];
  equipment?: string;
  deliveryTime?: string;
  isUploaded?: boolean;
}

export interface AddOnOption {
  id: string;
  name: string;
  price: number;
  description: string;
}
