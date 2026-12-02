export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  slug: string;
  shortDescription: string;
  detailedDescription: string;
  image: string;
  imageAlt: string;
  focusAreas: string[];
  deliverablesNote: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "planning-approval",
    number: "01",
    title: "Planning & Approval",
    slug: "planning-and-approval",
    shortDescription:
      "Professional planning and approval services to support building projects through a clear and organized design process.",
    detailedDescription:
      "Every enduring building begins with disciplined site analysis and thoughtful spatial planning. We prepare well-organized architectural layouts, site plans, and submission drawings tailored to project requirements and applicable local planning norms, supporting clients with clear documentation throughout the approval preparation process.",
    image: "/images/service-planning.jpg",
    imageAlt:
      "Illustrative architectural site plan drawings with precision brass scale ruler and calipers on a charcoal studio desk",
    focusAreas: [
      "Site layout planning and spatial orientation",
      "Functional room zoning and circulation studies",
      "Preparation of submission-ready plan documentation",
      "Surveying support and boundary-aligned layout drafting",
    ],
    deliverablesNote:
      "Documentation prepared in alignment with client briefs and prevailing submission guidelines.",
  },
  {
    id: "estimation-elevation",
    number: "02",
    title: "Estimation & Elevation",
    slug: "estimation-and-elevation",
    shortDescription:
      "Building estimation and elevation services focused on practical planning and thoughtful architectural presentation.",
    detailedDescription:
      "We pair quantitative material and cost estimation with expressive exterior elevation design so decisions remain grounded from day one. Our estimation breakdowns help establish realistic material projections, while our elevation studies shape facade proportions, material palettes, and daylighting character.",
    image: "/images/service-estimation.jpg",
    imageAlt:
      "Illustrative contemporary residential elevation study showing cantilevered slab, stone wall, and warm dusk lighting",
    focusAreas: [
      "Detailed quantity take-offs and preliminary cost estimation",
      "Contemporary residential and commercial facade elevations",
      "Material proportioning and architectural massing studies",
      "Practical value alignment between design intent and budget",
    ],
    deliverablesNote:
      "Structured estimation schedules alongside clear architectural elevation presentations.",
  },
  {
    id: "structural-design",
    number: "03",
    title: "Structural Design",
    slug: "structural-design",
    shortDescription:
      "Structural design solutions that prioritize engineering precision, stability, and functional building requirements.",
    detailedDescription:
      "Led by G.R. Gowtham, M.E., our structural engineering practice focuses on safe, efficient, and buildable structural systems. From foundation planning to column-beam framing and slab detailing, each structural scheme is analyzed to balance load performance, architectural openness, and practical site execution.",
    image: "/images/service-structural.jpg",
    imageAlt:
      "Illustrative architectural detail of exposed concrete beams and structural column geometry",
    focusAreas: [
      "Foundation layout and structural framing systems",
      "Reinforced concrete member sizing and reinforcement detailing",
      "Load-path verification for residential and commercial structures",
      "Coordination between architectural intent and structural stability",
    ],
    deliverablesNote:
      "Engineered structural drawings prioritizing safety, buildability, and clarity on site.",
  },
  {
    id: "tracing-blueprint",
    number: "04",
    title: "Tracing & Blueprint",
    slug: "tracing-and-blueprint",
    shortDescription:
      "Professional tracing and blueprint preparation to communicate building plans with clarity and precision.",
    detailedDescription:
      "Accurate technical drawings are the common language between designer, surveyor, and site engineer. We provide meticulous tracing, drafting refinement, and blueprint preparation so floor plans, sections, and technical sheets remain crisp, legible, and unambiguous for field reference and record keeping.",
    image: "/images/service-blueprint.jpg",
    imageAlt:
      "Illustrative macro photograph of architectural blueprint elevation lines on deep charcoal drafting paper",
    focusAreas: [
      "Precision architectural tracing and plan digitization",
      "Dimensioned working drawings, sections, and schedules",
      "Clean blueprint reproduction and sheet formatting",
      "Consistent line-weight hierarchy for rapid site readability",
    ],
    deliverablesNote:
      "High-clarity technical sheets prepared for reference, documentation, and site coordination.",
  },
  {
    id: "training-programs",
    number: "05",
    title: "Training Programs",
    slug: "training-programs",
    shortDescription:
      "Training programs designed to develop practical knowledge and understanding of engineering and building-related concepts.",
    detailedDescription:
      "Rooted in our commitment to Fostering Creativity, GRG offers focused training programs for aspiring engineers, students, and building practitioners. Sessions bridge academic theory and studio practice—covering drawing interpretation, structural concepts, surveying fundamentals, and practical planning workflows.",
    image: "/images/service-training.jpg",
    imageAlt:
      "Illustrative modern architectural engineering studio table with white scale model and rolled technical drawings",
    focusAreas: [
      "Applied structural engineering and drafting fundamentals",
      "Reading and preparing architectural and structural drawings",
      "Practical estimation and site-planning workflows",
      "Guided studio-oriented conceptual learning sessions",
    ],
    deliverablesNote:
      "Structured learning modules tailored to build practical engineering and design fluency.",
  },
];
