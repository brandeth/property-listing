import morningLightSuiteImage from "../assets/images/morning-light-suite.png";
import parklaneGardenResidenceImage from "../assets/images/parklane-garden-residence.png";
import skylineLivingLoftImage from "../assets/images/skyline-living-loft.png";
import southwoodsCourtyardHouseImage from "../assets/images/southwoods-courtyard-house.png";
import tagaytayMaisonImage from "../assets/images/tagaytay-maison.png";
import seafrontAtelierImage from "../assets/images/the-seafront-atelier.png";

import type { PropertyListing } from "../types/property";

export const featuredProperty: PropertyListing = {
  badge: "For Sale",
  title: "Modern 4‑Bedroom House in Manila Southwoods",
  location: "Manila Southwoods, Carmona, Cavite",
  price: "₱19,800,000",
  brochureHref: "/documents/southwoods-property-brochure.pdf",
  description:
    "A thoughtfully designed 4-bedroom residence that blends tropical warmth, clean modern lines, and everyday family comfort in one of the South’s most desirable addresses.",
  overview:
    "Experience modern living in this thoughtfully designed 4-bedroom home located in the prestigious Manila Southwoods community. This brand-new property offers a perfect blend of comfort, style, and functionality, ideal for families looking for a secure and serene environment.",
  heroImage: "/images/property/hero-house.png",
  heroImageAlt:
    "Front exterior of a modern tropical house in Manila Southwoods",
  stats: [
    { label: "Bedrooms", value: "4" },
    { label: "Bathrooms", value: "3" },
    { label: "sqm Lot Area", value: "240" },
  ],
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
  portfolioCards: [
    {
      title: "The Ayala Glass House",
      location: "Ayala Alabang, Muntinlupa",
      price: "$8,450,000",
      imageSrc: "/images/property/hero-house.png",
      imageAlt:
        "Contemporary residence with a broad pool terrace in Ayala Alabang",
      badge: "New Listing",
      imagePosition: "center center",
      stats: [
        { label: "Beds", value: "6", icon: "bed" },
        { label: "Baths", value: "8", icon: "bath" },
        { label: "sqft", value: "12,400", icon: "area" },
      ],
    },
    {
      title: "Tagaytay Maison",
      location: "Tagaytay Highlands, Cavite",
      price: "$12,200,000",
      imageSrc: tagaytayMaisonImage,
      imageAlt:
        "Refined landscaped approach framed by mature greenery in Tagaytay",
      imagePosition: "center center",
      stats: [
        { label: "Beds", value: "5", icon: "bed" },
        { label: "Baths", value: "6", icon: "bath" },
        { label: "sqft", value: "9,800", icon: "area" },
      ],
    },
    {
      title: "The Seafront Atelier",
      location: "Punta Fuego, Batangas",
      price: "$6,900,000",
      imageSrc: seafrontAtelierImage,
      imageAlt:
        "Luxury seafront villa with an infinity pool at sunset in Punta Fuego, Batangas",
      imagePosition: "54% center",
      stats: [
        { label: "Beds", value: "3", icon: "bed" },
        { label: "Baths", value: "4", icon: "bath" },
        { label: "sqft", value: "4,500", icon: "area" },
      ],
    },
  ],
  recommendedProperties: [
    {
      title: "Southwoods Courtyard House",
      location: "Manila Southwoods, Carmona, Cavite",
      price: "₱19,800,000",
      imageSrc: southwoodsCourtyardHouseImage,
      imageAlt:
        "Modern courtyard residence with a warm exterior in Manila Southwoods",
      badge: "Featured",
      imagePosition: "center center",
      stats: [
        { label: "Beds", value: "4", icon: "bed" },
        { label: "Baths", value: "3", icon: "bath" },
        { label: "sqft", value: "2,580", icon: "area" },
      ],
    },
    {
      title: "Tagaytay Ridge Maison",
      location: "Tagaytay Highlands, Cavite",
      price: "₱68,000,000",
      imageSrc: tagaytayMaisonImage,
      imageAlt:
        "Landscaped modern residence surrounded by greenery in Tagaytay Highlands",
      badge: "Weekend Escape",
      imagePosition: "center center",
      stats: [
        { label: "Beds", value: "5", icon: "bed" },
        { label: "Baths", value: "6", icon: "bath" },
        { label: "sqft", value: "5,920", icon: "area" },
      ],
    },
    {
      title: "Seafront Atelier Villa",
      location: "Punta Fuego, Batangas",
      price: "₱39,500,000",
      imageSrc: seafrontAtelierImage,
      imageAlt:
        "Luxury seafront home with an infinity pool overlooking the ocean",
      badge: "Coastal Living",
      imagePosition: "54% center",
      stats: [
        { label: "Beds", value: "3", icon: "bed" },
        { label: "Baths", value: "4", icon: "bath" },
        { label: "sqft", value: "4,500", icon: "area" },
      ],
    },
    {
      title: "Parklane Garden Residence",
      location: "Nuvali, Laguna",
      price: "₱16,400,000",
      imageSrc: parklaneGardenResidenceImage,
      imageAlt:
        "Private landscaped garden and arrival court at a family residence",
      badge: "Family Pick",
      imagePosition: "center center",
      stats: [
        { label: "Beds", value: "4", icon: "bed" },
        { label: "Baths", value: "3", icon: "bath" },
        { label: "sqft", value: "2,310", icon: "area" },
      ],
    },
    {
      title: "Skyline Living Loft",
      location: "Bonifacio Global City, Taguig",
      price: "₱12,600,000",
      imageSrc: skylineLivingLoftImage,
      imageAlt:
        "Airy loft-style living area with expansive windows and refined seating",
      badge: "City Ready",
      imagePosition: "center center",
      stats: [
        { label: "Beds", value: "2", icon: "bed" },
        { label: "Baths", value: "2", icon: "bath" },
        { label: "sqft", value: "1,420", icon: "area" },
      ],
    },
    {
      title: "Morning Light Suite",
      location: "Liliw, Laguna",
      price: "₱14,900,000",
      imageSrc: morningLightSuiteImage,
      imageAlt:
        "Quiet bedroom suite with balcony access and soft contemporary finishes",
      badge: "Private Retreat",
      imagePosition: "center center",
      stats: [
        { label: "Beds", value: "3", icon: "bed" },
        { label: "Baths", value: "2", icon: "bath" },
        { label: "sqft", value: "1,860", icon: "area" },
      ],
    },
  ],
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
  ctaPrimary: "Schedule a Viewing",
  ctaSecondary: "Download Brochure",
  formMessage:
    "Hello, I would like to learn more about your buying, selling, or rental services, and I am also interested in the Modern 4-Bedroom House in Manila Southwoods.",
};
