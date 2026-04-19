export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface PropertyStat {
  label: string;
  value: string;
}

export type ServiceCardIcon = "buy" | "sell" | "rent";

export type ServiceCardTheme = "sky" | "sage" | "sand";

export interface ServiceCard {
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: ServiceCardIcon;
  theme: ServiceCardTheme;
}

export type PropertyCardStatIcon = "bed" | "bath" | "area";

export interface PropertyCardStat {
  label: string;
  value: string;
  icon: PropertyCardStatIcon;
}

export interface PropertyCardDetails {
  slug: string;
  title: string;
  location: string;
  price: string;
  imageSrc: string;
  imageAlt: string;
  badge?: string;
  imagePosition?: string;
  stats: PropertyCardStat[];
}

export interface PropertyGalleryItem {
  src: string;
  alt: string;
  caption: string;
  imagePosition?: string;
}

export interface PropertyEssentialItem {
  label: string;
  value: string;
}

export interface PropertyMapCoordinates {
  lat: number;
  lng: number;
  zoom?: number;
}

export interface PropertyMapContent {
  title: string;
  address: string;
  description: string;
  directionsHref: string;
  coordinates: PropertyMapCoordinates;
  nearbyPlaces: string[];
}

export interface PropertyDetail extends PropertyCardDetails {
  summary: string;
  essentials: PropertyEssentialItem[];
  overview: string;
  storyParagraphs: string[];
  gallery: PropertyGalleryItem[];
  highlights: string[];
  map: PropertyMapContent;
  brochureHref?: string;
  inquiryMessage: string;
}

export type HomeFeatureIcon =
  | "home"
  | "sofa"
  | "kitchen"
  | "bedroom"
  | "garage"
  | "security";

export interface HomeFeatureCard {
  title: string;
  description: string;
  icon: HomeFeatureIcon;
}

export type CommunityBenefitIcon = "location" | "shield" | "leaf";

export type CommunityBenefitTheme = "green" | "blue" | "sand";

export interface CommunityBenefitCard {
  title: string;
  description: string;
  icon: CommunityBenefitIcon;
  accent: string;
  theme: CommunityBenefitTheme;
}

export interface ContactInfo {
  phone: string;
  email: string;
}

export interface PropertyListing {
  detailSlug: string;
  badge: string;
  title: string;
  location: string;
  price: string;
  brochureHref: string;
  description: string;
  overview: string;
  heroImage: string;
  heroImageAlt: string;
  stats: PropertyStat[];
  services: ServiceCard[];
  portfolioCards: PropertyCardDetails[];
  recommendedProperties: PropertyCardDetails[];
  highlightIntro: string;
  homeFeatures: HomeFeatureCard[];
  communityBenefits: CommunityBenefitCard[];
  aboutParagraphs: string[];
  trustPoints: string[];
  navItems: NavItem[];
  contact: ContactInfo;
  ctaPrimary: string;
  ctaSecondary: string;
  formMessage: string;
}
