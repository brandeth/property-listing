import morningLightSuiteImage from "../assets/images/morning-light-suite.png";
import parklaneGardenResidenceImage from "../assets/images/parklane-garden-residence.png";
import skylineLivingLoftImage from "../assets/images/skyline-living-loft.png";
import southwoodsCourtyardHouseImage from "../assets/images/southwoods-courtyard-house.png";
import tagaytayMaisonImage from "../assets/images/tagaytay-maison.png";
import seafrontAtelierImage from "../assets/images/the-seafront-atelier.png";

import type {
  PropertyDetail,
  PropertyEssentialItem,
  PropertyGalleryItem,
  PropertyMapCoordinates,
  PropertyMapContent,
} from "../types/property";

const mapsBaseUrl = "https://www.google.com/maps/search/?api=1&query=";
const propertyCoordinatesByAddress: Record<string, PropertyMapCoordinates> = {
  "Manila Southwoods, Carmona, Cavite": {
    lat: 14.3198,
    lng: 121.0495,
    zoom: 14,
  },
  "Ayala Alabang, Muntinlupa": {
    lat: 14.4127,
    lng: 121.0286,
    zoom: 14,
  },
  "Tagaytay Highlands, Cavite": {
    lat: 14.1079,
    lng: 120.9958,
    zoom: 13,
  },
  "Punta Fuego, Batangas": {
    lat: 13.6619,
    lng: 120.8874,
    zoom: 13,
  },
  "Nuvali, Laguna": {
    lat: 14.2376,
    lng: 121.0577,
    zoom: 14,
  },
  "Bonifacio Global City, Taguig": {
    lat: 14.5509,
    lng: 121.0503,
    zoom: 15,
  },
  "Liliw, Laguna": {
    lat: 14.1337,
    lng: 121.4368,
    zoom: 13,
  },
};

interface GallerySeed {
  caption: string;
  imagePosition?: string;
  src?: string;
  alt?: string;
}

function createGallery(
  imageSrc: string,
  imageAlt: string,
  seeds: GallerySeed[],
): PropertyGalleryItem[] {
  return seeds.map((seed) => ({
    src: seed.src ?? imageSrc,
    alt: seed.alt ?? imageAlt,
    caption: seed.caption,
    imagePosition: seed.imagePosition,
  }));
}

function createEssentials(
  entries: Array<[label: string, value: string]>,
): PropertyEssentialItem[] {
  return entries.map(([label, value]) => ({ label, value }));
}

function createMap(
  title: string,
  address: string,
  description: string,
  nearbyPlaces: string[],
): PropertyMapContent {
  const coordinates = propertyCoordinatesByAddress[address];

  if (!coordinates) {
    throw new Error(`Missing coordinates for property address: ${address}`);
  }

  return {
    title,
    address,
    description,
    directionsHref: `${mapsBaseUrl}${encodeURIComponent(address)}`,
    coordinates,
    nearbyPlaces,
  };
}

function createInquiryMessage(title: string, location: string) {
  return `Hello, I would like to schedule a viewing for ${title} in ${location}. Please share availability, payment options, and the next steps.`;
}

export const propertyDetails: PropertyDetail[] = [
  {
    slug: "manila-southwoods-modern-house",
    title: "Modern 4-Bedroom House in Manila Southwoods",
    location: "Manila Southwoods, Carmona, Cavite",
    price: "₱19,800,000",
    imageSrc: "/images/property/hero-house.png",
    imageAlt: "Front exterior of a modern tropical house in Manila Southwoods",
    badge: "For Sale",
    imagePosition: "center center",
    stats: [
      { label: "Bedrooms", value: "4", icon: "bed" },
      { label: "Bathrooms", value: "3", icon: "bath" },
      { label: "sqm Lot Area", value: "240", icon: "area" },
    ],
    summary:
      "A thoughtfully designed 4-bedroom residence that blends tropical warmth, clean modern lines, and everyday family comfort in one of the South's most desirable addresses.",
    essentials: createEssentials([
      ["Property Type", "Single detached house"],
      ["Parking", "2-car covered carport"],
      ["Turnover", "Brand-new turnover"],
      ["Furnishing", "Unfurnished"],
      ["Viewing", "Private viewing by appointment"],
    ]),
    overview:
      "Experience modern living in a brand-new Manila Southwoods home planned for family routines, natural light, and easy entertaining. The layout balances generous shared spaces with private bedrooms, making it a strong fit for both end-use buyers and households upgrading from smaller city properties.",
    storyParagraphs: [
      "Clean architectural lines, warm finishes, and wide openings give the home a bright, grounded character from the moment you arrive. The living, dining, and kitchen zones connect naturally, creating a practical everyday layout without losing a sense of polish.",
      "Set inside a secure Southwoods address, the property benefits from calmer streets, greener surroundings, and fast access to major road links. It offers the kind of suburban breathing room many buyers want without giving up day-to-day convenience.",
    ],
    gallery: createGallery(
      "/images/property/hero-house.png",
      "Front exterior of a modern tropical house in Manila Southwoods",
      [
        {
          caption:
            "Street-facing facade with a broad, welcoming arrival court.",
          imagePosition: "center center",
        },
        {
          src: southwoodsCourtyardHouseImage,
          alt: "Warm courtyard exterior at a contemporary home in Manila Southwoods",
          caption:
            "A courtyard-led exterior language with softer residential detailing.",
          imagePosition: "center center",
        },
        {
          src: morningLightSuiteImage,
          alt: "Bright bedroom suite with balcony access and soft finishes",
          caption:
            "Private bedroom styling that matches the home's calm, airy mood.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Four-bedroom layout with clear separation between shared and private spaces",
      "Open living and dining core designed for family hosting and daily ease",
      "Garden-ready frontage with two-car parking and flexible outdoor use",
      "Secure gated community with fast access to SLEX and everyday essentials",
    ],
    map: createMap(
      "Neighborhood & Access",
      "Manila Southwoods, Carmona, Cavite",
      "A premium Southwoods address that gives residents a greener setting, guarded entry, and practical links to business districts, schools, and weekend destinations in the South.",
      [
        "Southwoods Mall and daily retail essentials nearby",
        "Quick access to SLEX for Metro Manila commutes",
        "Established gated community with wide internal roads",
        "Close to schools, dining, and service hubs in Carmona and Biñan",
      ],
    ),
    brochureHref: "/documents/southwoods-property-brochure.pdf",
    inquiryMessage: createInquiryMessage(
      "Modern 4-Bedroom House in Manila Southwoods",
      "Manila Southwoods, Carmona, Cavite",
    ),
  },
  {
    slug: "ayala-glass-house",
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
    summary:
      "A glass-wrapped estate planned for large-scale entertaining, indoor-outdoor flow, and private family living in one of the metro's most established luxury enclaves.",
    essentials: createEssentials([
      ["Property Type", "Luxury estate home"],
      ["Parking", "4-car motor court"],
      ["Turnover", "Move-in ready"],
      ["Furnishing", "Semi-furnished"],
      ["Viewing", "Concierge viewing schedule"],
    ]),
    overview:
      "The Ayala Glass House combines expressive architecture with a functional residential plan. Floor-to-ceiling glazing, wide entertaining spaces, and a resort-style terrace make it suited to buyers who want both presence and day-to-day livability.",
    storyParagraphs: [
      "The main social rooms open generously toward the outdoor leisure areas, giving the home a strong hospitality feel without sacrificing privacy. It reads as polished and expansive, but still organized enough for long-term family use.",
      "Ayala Alabang remains one of the country's benchmark residential villages, valued for its mature streetscape, strong security, and close access to schools, retail, and business destinations across the South corridor.",
    ],
    gallery: createGallery(
      "/images/property/hero-house.png",
      "Contemporary residence with a broad pool terrace in Ayala Alabang",
      [
        {
          caption:
            "A dramatic glazed exterior designed for seamless indoor-outdoor living.",
          imagePosition: "center center",
        },
        {
          src: skylineLivingLoftImage,
          alt: "Refined modern living room with expansive glazing",
          caption: "Open-plan entertaining zones with generous natural light.",
          imagePosition: "center center",
        },
        {
          src: morningLightSuiteImage,
          alt: "Quiet bedroom suite with balcony access and soft finishes",
          caption:
            "Private suites finished with a lighter, more restful palette.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Large-format entertaining spaces anchored by full-height glass",
      "Six-bedroom configuration with dedicated guest and family zones",
      "Pool terrace and outdoor lounge potential for weekend hosting",
      "Prestige village address near schools, dining, and retail",
    ],
    map: createMap(
      "Village Setting",
      "Ayala Alabang, Muntinlupa",
      "A landmark south Metro Manila neighborhood known for secure village living, mature landscaping, and direct access to major commercial corridors.",
      [
        "Close to Alabang Town Center and Molito lifestyle areas",
        "Fast access to business hubs in Alabang and Filinvest",
        "Near leading schools and medical facilities",
        "Highly established village environment with strong resale appeal",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "The Ayala Glass House",
      "Ayala Alabang, Muntinlupa",
    ),
  },
  {
    slug: "tagaytay-maison",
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
    summary:
      "A highland retreat with a calmer residential rhythm, landscaped arrival, and generous volumes designed for long weekends or full-time mountain living.",
    essentials: createEssentials([
      ["Property Type", "Highland retreat residence"],
      ["Parking", "3-car parking"],
      ["Turnover", "Move-in ready"],
      ["Furnishing", "Semi-furnished"],
      ["Ideal For", "Weekend or full-time living"],
    ]),
    overview:
      "Tagaytay Maison leans into a softer luxury language: slower mornings, cooler weather, and leisure-oriented spaces that feel appropriate for both family gatherings and quiet private stays. It works as a weekend escape, but it is scaled for longer occupancy.",
    storyParagraphs: [
      "The approach is part of the home's character, with greenery and layered landscaping setting the tone before you enter the main living spaces. Inside, the layout favors comfortable hosting and open social circulation.",
      "As a Tagaytay Highlands address, the property is positioned for buyers who value climate, privacy, and access to established leisure infrastructure without stepping too far from Metro Manila.",
    ],
    gallery: createGallery(
      tagaytayMaisonImage,
      "Refined landscaped approach framed by mature greenery in Tagaytay",
      [
        {
          caption: "A composed arrival sequence framed by mature planting.",
          imagePosition: "center center",
        },
        {
          caption: "Landscape-forward architecture suited to a cooler setting.",
          imagePosition: "52% center",
        },
        {
          src: morningLightSuiteImage,
          alt: "Quiet bedroom suite with balcony access and soft finishes",
          caption:
            "Guest-ready interiors shaped for longer, more restful stays.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Five-bedroom retreat with generous entertaining capacity",
      "Landscaped entry experience that reinforces privacy and calm",
      "Mountain-climate positioning for weekend and seasonal use",
      "Strong fit for buyers seeking a luxury second-home profile",
    ],
    map: createMap(
      "Highland Location",
      "Tagaytay Highlands, Cavite",
      "Positioned in one of Tagaytay's most established premium communities, with access to leisure amenities, open views, and a cooler climate year-round.",
      [
        "Near leisure and golf-oriented lifestyle destinations",
        "Convenient access to Tagaytay dining and retail clusters",
        "Cooler weather and greener surroundings year-round",
        "Well-suited to second-home and legacy property buyers",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "Tagaytay Maison",
      "Tagaytay Highlands, Cavite",
    ),
  },
  {
    slug: "seafront-atelier",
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
    summary:
      "A compact luxury seafront villa where horizon views, relaxed entertaining, and strong design restraint define the experience.",
    essentials: createEssentials([
      ["Property Type", "Seafront villa"],
      ["Parking", "2-car parking"],
      ["Turnover", "Designer-finished turnover"],
      ["Furnishing", "Furnished common areas"],
      ["Ideal For", "Private weekend leisure base"],
    ]),
    overview:
      "The Seafront Atelier is intentionally scaled: large enough for elevated hosting, but still intimate enough to feel personal and restorative. It is a clean fit for buyers who want a weekend coastal base without the overhead of a much larger estate.",
    storyParagraphs: [
      "The outdoor-facing plan keeps attention on the water, using terraces, glazing, and a strong indoor-outdoor threshold to turn the sea view into the home's main design asset.",
      "Punta Fuego remains a preferred coastal address for privacy-minded leisure buyers, with club access, established infrastructure, and a stronger sense of retreat than denser beach destinations.",
    ],
    gallery: createGallery(
      seafrontAtelierImage,
      "Luxury seafront villa with an infinity pool at sunset in Punta Fuego, Batangas",
      [
        {
          caption: "Infinity-edge outdoor living anchored by open sea views.",
          imagePosition: "54% center",
        },
        {
          caption: "A villa profile designed to keep the coastline in focus.",
          imagePosition: "60% center",
        },
        {
          src: skylineLivingLoftImage,
          alt: "Airy living area with expansive windows and refined seating",
          caption:
            "Interior styling inspiration for a lighter coastal entertaining mood.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Coastal entertaining with uninterrupted sunset-facing outlooks",
      "Three-bedroom plan sized for relaxed private use and hosting",
      "Infinity pool and terrace configuration with resort-like feel",
      "Leisure-driven location inside an established beach community",
    ],
    map: createMap(
      "Coastal Access",
      "Punta Fuego, Batangas",
      "A seafront community setting that balances privacy, leisure access, and the kind of driveable weekend distance many Metro Manila buyers still prefer.",
      [
        "Near club amenities and private leisure facilities",
        "Driveable from Metro Manila for short-stay use",
        "Coastline setting with strong privacy and lower density",
        "Positioned for buyers prioritizing retreat-style living",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "The Seafront Atelier",
      "Punta Fuego, Batangas",
    ),
  },
  {
    slug: "southwoods-courtyard-house",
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
    summary:
      "A warm contemporary family home with a courtyard-led exterior and a practical scale for buyers moving into Southwoods for the first time.",
    essentials: createEssentials([
      ["Property Type", "Family courtyard house"],
      ["Parking", "2-car carport"],
      ["Turnover", "Ready for turnover"],
      ["Furnishing", "Unfurnished"],
      ["Viewing", "Private viewing by appointment"],
    ]),
    overview:
      "Southwoods Courtyard House offers a more residential, less formal expression of the same premium community story: secure streets, greener surroundings, and a house size that works well for everyday family use without feeling oversized.",
    storyParagraphs: [
      "The home's composition uses warmer materials and a friendlier street presence to make the arrival feel immediately livable. It is well matched to families who want a clean, updated product with less maintenance pressure than a much larger estate.",
      "Its value proposition rests on balance: comfortable dimensions, good privacy, dependable security, and an address that remains practical for both school runs and South corridor commutes.",
    ],
    gallery: createGallery(
      southwoodsCourtyardHouseImage,
      "Modern courtyard residence with a warm exterior in Manila Southwoods",
      [
        {
          caption: "Warm modern exterior composition with courtyard character.",
          imagePosition: "center center",
        },
        {
          src: "/images/property/hero-house.png",
          alt: "Front exterior of a modern tropical house in Manila Southwoods",
          caption:
            "A more elevated facade reference within the same Southwoods setting.",
          imagePosition: "center center",
        },
        {
          src: morningLightSuiteImage,
          alt: "Bright bedroom suite with balcony access and soft finishes",
          caption:
            "Bedroom styling suitable for an easy family-ready turnover.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Four-bedroom plan scaled for practical full-time family use",
      "Courtyard-led design language with softer exterior character",
      "Strong fit for upgraders moving from denser city neighborhoods",
      "Secure Southwoods setting with lifestyle and access advantages",
    ],
    map: createMap(
      "Community Advantage",
      "Manila Southwoods, Carmona, Cavite",
      "An established gated community that gives buyers a cleaner suburban rhythm while staying connected to South Luzon work and lifestyle routes.",
      [
        "Near Southwoods Mall and local service destinations",
        "Fast SLEX connectivity toward Muntinlupa and Makati",
        "Guarded village setup with greener internal roads",
        "Appealing option for upgrading families and long-term end users",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "Southwoods Courtyard House",
      "Manila Southwoods, Carmona, Cavite",
    ),
  },
  {
    slug: "tagaytay-ridge-maison",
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
    summary:
      "A higher-value Tagaytay retreat with resort energy, broader entertaining scope, and a strong weekend-home profile for multigenerational use.",
    essentials: createEssentials([
      ["Property Type", "Luxury second home"],
      ["Parking", "4-car parking"],
      ["Turnover", "Move-in ready"],
      ["Furnishing", "Semi-furnished"],
      ["Ideal For", "Multigenerational weekend home"],
    ]),
    overview:
      "Tagaytay Ridge Maison emphasizes leisure and hosting, giving buyers a more expansive version of the highland-home idea. It is designed for longer stays, larger gatherings, and a stronger sense of separation from city tempo.",
    storyParagraphs: [
      "The architecture gives equal weight to arrival, lounge, and retreat spaces, which makes the house feel destination-like rather than simply residential. That positioning matters for buyers who expect the property to carry family traditions over time.",
      "Its community context supports that use case well, pairing privacy and cooler climate with amenity access and a recognizable luxury address in Tagaytay.",
    ],
    gallery: createGallery(
      tagaytayMaisonImage,
      "Landscaped modern residence surrounded by greenery in Tagaytay Highlands",
      [
        {
          caption:
            "An elevated mountain-home profile with formal arrival landscaping.",
          imagePosition: "center center",
        },
        {
          src: parklaneGardenResidenceImage,
          alt: "Private landscaped garden and arrival court at a family residence",
          caption:
            "Garden-led moments that reinforce the escape-home atmosphere.",
          imagePosition: "center center",
        },
        {
          src: morningLightSuiteImage,
          alt: "Quiet bedroom suite with balcony access and soft finishes",
          caption:
            "Guest accommodations suited to slower, longer stays in Tagaytay.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "High-value five-bedroom second-home positioning",
      "Entertaining-ready plan for larger family gatherings",
      "Landscape presence and cooler-climate lifestyle appeal",
      "Strong legacy-home fit for long-term leisure ownership",
    ],
    map: createMap(
      "Weekend Escape Location",
      "Tagaytay Highlands, Cavite",
      "A recognizable leisure-driven address that supports seasonal use, private hosting, and a slower residential cadence outside Metro Manila.",
      [
        "Accessible from key Metro Manila south routes",
        "Near dining, leisure, and scenic activity clusters",
        "Cool climate and greener elevation year-round",
        "High-fit address for second-home ownership patterns",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "Tagaytay Ridge Maison",
      "Tagaytay Highlands, Cavite",
    ),
  },
  {
    slug: "seafront-atelier-villa",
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
    summary:
      "A higher-ticket coastal residence for buyers who want a stronger seafront lifestyle statement while keeping ownership manageable and leisure-focused.",
    essentials: createEssentials([
      ["Property Type", "Coastal luxury villa"],
      ["Parking", "2-car parking"],
      ["Turnover", "Turnkey leisure home"],
      ["Furnishing", "Furnished social spaces"],
      ["Ideal For", "Hosted weekend use"],
    ]),
    overview:
      "Seafront Atelier Villa builds on the same waterfront appeal as the atelier listing, but presents it as a more premium, destination-driven ownership choice. It is shaped for buyers who want the coast to feel like a deliberate part of their lifestyle identity.",
    storyParagraphs: [
      "Its strongest asset is how consistently it keeps the outdoors present, from poolside lounging to interior sightlines. Even the quieter rooms benefit from the sense of openness that comes with a well-positioned seafront site.",
      "For many buyers, the appeal here is lifestyle simplification: one refined coastal base that is easy to return to, easy to host from, and distinctive enough to feel worth the drive every time.",
    ],
    gallery: createGallery(
      seafrontAtelierImage,
      "Luxury seafront home with an infinity pool overlooking the ocean",
      [
        {
          caption:
            "Wide-water outlooks that define the property's mood immediately.",
          imagePosition: "54% center",
        },
        {
          caption: "An entertaining terrace shaped around the view corridor.",
          imagePosition: "60% center",
        },
        {
          src: skylineLivingLoftImage,
          alt: "Airy loft-style living area with expansive windows and refined seating",
          caption:
            "Interior styling inspiration for light-filled seaside entertaining.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Coastal-luxury positioning with stronger lifestyle signaling",
      "Three-bedroom layout suited to hosted weekend use",
      "Infinity pool and terrace sequence with sunset-facing appeal",
      "Driveable seafront address inside an established private community",
    ],
    map: createMap(
      "Waterfront Setting",
      "Punta Fuego, Batangas",
      "A private leisure location tailored to buyers who want a consistent coastal retreat with club-driven lifestyle support and lower-density surroundings.",
      [
        "Established private coastal community and leisure access",
        "Weekend-drive distance from Metro Manila",
        "Strong privacy and resort-like atmosphere",
        "Excellent fit for personal-use beach ownership",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "Seafront Atelier Villa",
      "Punta Fuego, Batangas",
    ),
  },
  {
    slug: "parklane-garden-residence",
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
    summary:
      "A garden-forward Nuvali home with a practical family layout, softer outdoor character, and strong everyday livability for buyers focused on routine and community.",
    essentials: createEssentials([
      ["Property Type", "Garden residence"],
      ["Parking", "2-car carport"],
      ["Turnover", "Ready for turnover"],
      ["Furnishing", "Unfurnished"],
      ["Ideal For", "Long-term family living"],
    ]),
    overview:
      "Parklane Garden Residence sits in the sweet spot between aspirational and manageable. The scale is efficient, the setting is family-oriented, and the lifestyle logic is easy to understand for end-use buyers leaving denser urban neighborhoods.",
    storyParagraphs: [
      "The landscape presence gives the property warmth before you even step inside, which matters for homes meant to be lived in daily rather than reserved for purely showcase value.",
      "Nuvali's appeal comes from that same balance: planned-community structure, green open areas, and a wider ecosystem of schools, retail, and recreation that supports long-term family ownership.",
    ],
    gallery: createGallery(
      parklaneGardenResidenceImage,
      "Private landscaped garden and arrival court at a family residence",
      [
        {
          caption: "Garden-led arrival with a softer, more residential feel.",
          imagePosition: "center center",
        },
        {
          caption:
            "A family-home facade that prioritizes warmth over formality.",
          imagePosition: "55% center",
        },
        {
          src: morningLightSuiteImage,
          alt: "Quiet bedroom suite with balcony access and soft finishes",
          caption:
            "Bedroom finishes aligned with a calmer suburban living pattern.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Four-bedroom layout optimized for long-term end use",
      "Garden-focused frontage with welcoming everyday character",
      "Nuvali address near schools, retail, and open green space",
      "Strong fit for families prioritizing routine, access, and balance",
    ],
    map: createMap(
      "Nuvali Access",
      "Nuvali, Laguna",
      "A planned Laguna address known for its open spaces, family-oriented amenities, and access to business and school corridors in the South.",
      [
        "Near Nuvali retail, parks, and recreation zones",
        "Accessible to schools and essential day-to-day services",
        "Green master-planned community environment",
        "Appealing to growing families relocating southward",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "Parklane Garden Residence",
      "Nuvali, Laguna",
    ),
  },
  {
    slug: "skyline-living-loft",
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
    summary:
      "A polished BGC loft-style residence for buyers who want a compact urban footprint without giving up light, height, or design presence.",
    essentials: createEssentials([
      ["Property Type", "Loft-style condominium"],
      ["Parking", "1 dedicated slot"],
      ["Turnover", "Move-in ready"],
      ["Furnishing", "Semi-furnished"],
      ["Ideal For", "End use or rental investment"],
    ]),
    overview:
      "Skyline Living Loft is organized around openness and efficiency. The layout favors a cleaner city-living profile, making it attractive to professionals, investors, and buyers who want a central location with a more elevated interior experience.",
    storyParagraphs: [
      "Its visual identity comes from volume and glazing rather than sheer square footage, which is why it feels larger and more flexible than many similarly sized city units.",
      "The BGC location reinforces that advantage by keeping business, dining, retail, and day-to-day essentials within a short radius, which is exactly what many urban buyers are paying for.",
    ],
    gallery: createGallery(
      skylineLivingLoftImage,
      "Airy loft-style living area with expansive windows and refined seating",
      [
        {
          caption:
            "Double-height visual energy with a clean contemporary palette.",
          imagePosition: "center center",
        },
        {
          caption:
            "An open social zone suited to modern city routines and hosting.",
          imagePosition: "58% center",
        },
        {
          src: morningLightSuiteImage,
          alt: "Quiet bedroom suite with balcony access and soft finishes",
          caption:
            "Bedroom styling consistent with a calm urban retreat concept.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Loft-style layout with strong natural light and height",
      "Two-bedroom city residence with efficient luxury positioning",
      "Ideal for professionals, investors, or pieds-a-terre buyers",
      "Prime BGC access to offices, dining, and retail destinations",
    ],
    map: createMap(
      "Urban Convenience",
      "Bonifacio Global City, Taguig",
      "A city-core location designed around walkability, business access, and proximity to some of Metro Manila's strongest retail and dining nodes.",
      [
        "Near office towers and corporate headquarters",
        "Walkable access to dining, retail, and lifestyle zones",
        "Strong investor and rental-market positioning",
        "Efficient urban base for work-led routines",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "Skyline Living Loft",
      "Bonifacio Global City, Taguig",
    ),
  },
  {
    slug: "morning-light-suite",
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
    summary:
      "A quiet low-density residence defined by soft interiors, slower pacing, and a bedroom-forward layout suited to buyers seeking a more private domestic environment.",
    essentials: createEssentials([
      ["Property Type", "Private retreat residence"],
      ["Parking", "2-car parking"],
      ["Turnover", "Move-in ready"],
      ["Furnishing", "Semi-furnished"],
      ["Ideal For", "Full-time or retreat living"],
    ]),
    overview:
      "Morning Light Suite offers a calmer kind of luxury. Instead of scale or spectacle, its appeal comes from light, privacy, and a gentler day-to-day rhythm that fits both end-use buyers and weekend owners.",
    storyParagraphs: [
      "The interior mood is its strongest differentiator, using softer finishes and a brighter palette to create an immediately restful feeling. That makes it especially appealing to buyers who prioritize personal comfort over statement architecture.",
      "Its Laguna setting supports that positioning with a lower-density context, a quieter pace, and easier access to greenery and smaller-town routines than denser urban nodes can offer.",
    ],
    gallery: createGallery(
      morningLightSuiteImage,
      "Quiet bedroom suite with balcony access and soft contemporary finishes",
      [
        {
          caption:
            "Bedroom-led styling that emphasizes calm and natural light.",
          imagePosition: "center center",
        },
        {
          caption: "A softer palette designed for slower daily routines.",
          imagePosition: "55% center",
        },
        {
          src: parklaneGardenResidenceImage,
          alt: "Private landscaped garden and arrival court at a family residence",
          caption:
            "An outdoor setting that reinforces the retreat-oriented atmosphere.",
          imagePosition: "center center",
        },
      ],
    ),
    highlights: [
      "Three-bedroom residence with privacy-led interior planning",
      "Soft contemporary finishes and brighter room styling",
      "Well-suited to buyers seeking a calmer Laguna base",
      "Balanced use case for full-time living or personal retreat ownership",
    ],
    map: createMap(
      "Laguna Retreat Setting",
      "Liliw, Laguna",
      "A quieter Laguna location that supports lower-density living and a more relaxed residential pace, while staying connected to broader South Luzon routes.",
      [
        "Greener, less dense local environment",
        "Good fit for private-use or retreat-oriented ownership",
        "Accessible to nearby town centers and local commerce",
        "Comfort-driven location for buyers leaving dense urban setups",
      ],
    ),
    inquiryMessage: createInquiryMessage(
      "Morning Light Suite",
      "Liliw, Laguna",
    ),
  },
];

const propertyDetailsBySlug = new Map(
  propertyDetails.map((property) => [property.slug, property]),
);

function requireProperty(slug: string) {
  const property = propertyDetailsBySlug.get(slug);

  if (!property) {
    throw new Error(`Unknown property slug: ${slug}`);
  }

  return property;
}

function getPropertiesBySlugs(slugs: string[]) {
  return slugs.map((slug) => requireProperty(slug));
}

function getLocationTokens(location: string) {
  return location
    .split(",")
    .map((segment) => segment.trim().toLowerCase())
    .filter(Boolean);
}

function getBedroomCount(property: PropertyDetail) {
  return property.stats.find((stat) => stat.icon === "bed")?.value ?? "";
}

function getRelatedScore(source: PropertyDetail, candidate: PropertyDetail) {
  const sourceTokens = new Set(getLocationTokens(source.location));
  const sharedLocationCount = getLocationTokens(candidate.location).filter(
    (token) => sourceTokens.has(token),
  ).length;

  let score = sharedLocationCount * 3;

  if (source.badge && candidate.badge && source.badge === candidate.badge) {
    score += 1;
  }

  if (getBedroomCount(source) === getBedroomCount(candidate)) {
    score += 1;
  }

  return score;
}

export const featuredHeroPropertyDetail = requireProperty(
  "manila-southwoods-modern-house",
);

export const portfolioPropertyDetails = getPropertiesBySlugs([
  "ayala-glass-house",
  "tagaytay-maison",
  "seafront-atelier",
]);

export const recommendedPropertyDetails = getPropertiesBySlugs([
  "southwoods-courtyard-house",
  "tagaytay-ridge-maison",
  "seafront-atelier-villa",
  "parklane-garden-residence",
  "skyline-living-loft",
  "morning-light-suite",
]);

export function getPropertyBySlug(slug: string) {
  return propertyDetailsBySlug.get(slug);
}

export function getRelatedProperties(slug: string, limit = 3) {
  const property = propertyDetailsBySlug.get(slug);

  if (!property) {
    return [];
  }

  return propertyDetails
    .filter((candidate) => candidate.slug !== property.slug)
    .sort((left, right) => {
      const scoreDifference =
        getRelatedScore(property, right) - getRelatedScore(property, left);

      if (scoreDifference !== 0) {
        return scoreDifference;
      }

      return left.title.localeCompare(right.title);
    })
    .slice(0, limit);
}

export function hasPropertySlug(slug: string) {
  return propertyDetailsBySlug.has(slug);
}
