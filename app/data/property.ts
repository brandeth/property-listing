import {
  featuredHeroPropertyDetail,
  portfolioPropertyDetails,
  recommendedPropertyDetails,
} from "./property-details";

import type {
  PropertyDetail,
  PropertyListing,
  PropertyStat,
} from "../types/property";

function toLandingStats(stats: PropertyDetail["stats"]): PropertyStat[] {
  return stats.map((stat) => ({
    label:
      stat.icon === "bed"
        ? "Bedrooms"
        : stat.icon === "bath"
          ? "Bathrooms"
          : /sqm/i.test(stat.label)
            ? "sqm Lot Area"
            : /sq\s*ft/i.test(stat.label) || /sqft/i.test(stat.label)
              ? "sq ft Floor Area"
              : stat.label,
    value: stat.value,
  }));
}

export const featuredProperty: PropertyListing = {
  detailSlug: featuredHeroPropertyDetail.slug,
  badge: featuredHeroPropertyDetail.badge ?? "For Sale",
  title: featuredHeroPropertyDetail.title,
  location: featuredHeroPropertyDetail.location,
  price: featuredHeroPropertyDetail.price,
  brochureHref:
    featuredHeroPropertyDetail.brochureHref ??
    "/documents/southwoods-property-brochure.pdf",
  description: featuredHeroPropertyDetail.summary,
  overview: featuredHeroPropertyDetail.overview,
  heroImage: featuredHeroPropertyDetail.imageSrc,
  heroImageAlt: featuredHeroPropertyDetail.imageAlt,
  stats: toLandingStats(featuredHeroPropertyDetail.stats),
  services: [
    {
      title: "Buy a home",
      description:
        "Find your place with an immersive search experience and the latest listings, including homes you will not find anywhere else.",
      ctaLabel: "Browse homes",
      href: "#inquiry",
      icon: "buy",
      theme: "sky",
    },
    {
      title: "Sell a home",
      description:
        "No matter what path you take to sell your home, we can help you navigate a confident and successful sale.",
      ctaLabel: "See your options",
      href: "#inquiry",
      icon: "sell",
      theme: "sage",
    },
    {
      title: "Rent a home",
      description:
        "Explore a seamless rental experience, from searching available homes to applying and moving in with confidence.",
      ctaLabel: "Find rentals",
      href: "#inquiry",
      icon: "rent",
      theme: "sand",
    },
  ],
  portfolioCards: portfolioPropertyDetails,
  recommendedProperties: recommendedPropertyDetails,
  highlightIntro: "Comfort-first spaces and key community perks.",
  homeFeatures: [
    {
      title: "Brand New and Ready",
      description: "Move in and settle quickly.",
      icon: "home",
    },
    {
      title: "Open Living and Dining",
      description: "Made for family time.",
      icon: "sofa",
    },
    {
      title: "Modern Built-in Kitchen",
      description: "Clean, practical, and easy to keep.",
      icon: "kitchen",
    },
    {
      title: "Bedroom with Balcony",
      description: "Private, bright, and airy.",
      icon: "bedroom",
    },
    {
      title: "Garden and 2-Car Carport",
      description: "Outdoor space with easy parking.",
      icon: "garage",
    },
    {
      title: "24/7 Gated Security",
      description: "Peace of mind, all day.",
      icon: "security",
    },
  ],
  communityBenefits: [
    {
      title: "Prime Location",
      description:
        "Inside Manila Southwoods, with quick access to SLEX and nearby daily essentials.",
      icon: "location",
      accent: "#16a34a",
      theme: "green",
    },
    {
      title: "Safe & Secure",
      description:
        "Gated access with 24/7 neighborhood security and added peace of mind.",
      icon: "shield",
      accent: "#15803d",
      theme: "blue",
    },
    {
      title: "Green Environment",
      description:
        "Wide roads, open parks, and greener surroundings for calmer daily living.",
      icon: "leaf",
      accent: "#65a30d",
      theme: "sand",
    },
  ],
  aboutParagraphs: [
    "Experience modern living in this thoughtfully designed 4-bedroom home located in the prestigious Manila Southwoods community. This brand-new property offers a perfect blend of comfort, style, and functionality, ideal for families looking for a secure and serene environment.",
    "With its contemporary design, quality finishes, and strategic location, this house is more than just a home. It is an investment in your future.",
  ],
  trustPoints: [
    "Private viewings available by appointment",
    "Ideal for end-use buyers and upgrading families",
    "Guidance available for financing and due diligence",
  ],
  navItems: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#inquiry" },
  ],
  contact: {
    phone: "+63 917 123 4567",
    email: "realtor.delacruz@gmail.com",
  },
  ctaPrimary: "View Property Details",
  ctaSecondary: "Download Brochure",
  formMessage:
    "Hello, I would like to learn more about your buying, selling, or rental services, and I am also interested in the Modern 4-Bedroom House in Manila Southwoods.",
};
