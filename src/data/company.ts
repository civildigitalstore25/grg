export const COMPANY = {
  name: "GRG",
  subtitle: "ENGINEERING & DESIGN",
  tagline: "Fostering Creativity",
  principal: {
    name: "G.R. Gowtham",
    qualification: "M.E.",
    fullTitle: "G.R. Gowtham, M.E.",
    designation: "Structural Engineer & Licensed Surveyor",
  },
  location: {
    city: "Thanjavur",
    state: "Tamil Nadu",
    country: "India",
    shortLabel: "THANJAVUR, INDIA",
    addressLines: [
      "B.F. No. 2, Praba Complex,",
      "Medical College Road,",
      "Thanjavur – 613007,",
      "Tamil Nadu, India.",
    ],
    fullAddress:
      "B.F. No. 2, Praba Complex, Medical College Road, Thanjavur – 613007, Tamil Nadu, India",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=B.F.+No.+2%2C+Praba+Complex%2C+Medical+College+Road%2C+Thanjavur+613007%2C+Tamil+Nadu%2C+India",
  },
  contact: {
    phonePrimary: "9092857650",
    phonePrimaryHref: "tel:+919092857650",
    phoneSecondary: "9489648910",
    phoneSecondaryHref: "tel:+919489648910",
    whatsappNumber: "9092857650",
    whatsappHref: "https://wa.me/919092857650",
    email: "grgconstruction.pvt@gmail.com",
    emailHref: "mailto:grgconstruction.pvt@gmail.com",
  },
} as const;

export const NAVIGATION_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export const WHY_CHOOSE_POINTS = [
  {
    number: "01",
    title: "Engineering Expertise",
    description:
      "Technical practice grounded in postgraduate structural engineering principles and licensed surveying methodology led directly by G.R. Gowtham, M.E.",
  },
  {
    number: "02",
    title: "Professional Planning",
    description:
      "Structured spatial planning, documentation, and site coordination designed to bring clarity from initial concept through execution readiness.",
  },
  {
    number: "03",
    title: "Structural Precision",
    description:
      "Load paths, member proportions, and detailing approached with disciplined analytical rigor for stability, safety, and constructability.",
  },
  {
    number: "04",
    title: "Creative Approach",
    description:
      "Guided by our ethos of Fostering Creativity, we unite functional engineering logic with refined architectural proportions and visual clarity.",
  },
] as const;

export interface ArchitecturalVisual {
  id: string;
  src: string;
  alt: string;
  category: string;
  caption: string;
  aspect: "landscape" | "portrait" | "wide";
}

export const ARCHITECTURAL_GALLERY: ArchitecturalVisual[] = [
  {
    id: "residential-elevation",
    src: "/images/service-estimation.jpg",
    alt: "Illustrative contemporary residential elevation with cantilevered concrete slab and warm natural stone walls",
    category: "Residential Architecture",
    caption: "Illustrative visual — cantilevered concrete & stone elevation study",
    aspect: "wide",
  },
  {
    id: "commercial-geometry",
    src: "/images/showcase-commercial.jpg",
    alt: "Illustrative modern commercial facade featuring dark anodized mullions, precast concrete spandrels, and bronze accents",
    category: "Commercial Structures",
    caption: "Illustrative visual — commercial facade rhythm & vertical structure",
    aspect: "landscape",
  },
  {
    id: "structural-framing",
    src: "/images/service-structural.jpg",
    alt: "Illustrative exposed board-formed concrete structural beams and column grid in dramatic shadow",
    category: "Structural Engineering",
    caption: "Illustrative visual — reinforced concrete framing & load geometry",
    aspect: "landscape",
  },
  {
    id: "staircase-detail",
    src: "/images/showcase-detail.jpg",
    alt: "Illustrative architectural detail of a cantilevered concrete and travertine staircase with minimalist bronze handrail",
    category: "Architectural Details",
    caption: "Illustrative visual — sculptural cantilever & interior joinery",
    aspect: "landscape",
  },
  {
    id: "blueprint-precision",
    src: "/images/service-blueprint.jpg",
    alt: "Illustrative macro view of architectural tracing paper and technical blueprint structural grid lines",
    category: "Technical Documentation",
    caption: "Illustrative visual — drafting precision & blueprint documentation",
    aspect: "wide",
  },
];
