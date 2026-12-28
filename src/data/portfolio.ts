import profileData from "./profile.json";
import skillsData from "./skills.json";

export const profile = profileData.profile;
export const socials = profileData.socials;
export const phoneHref = `tel:${profile.phone.replace(/[^\d+]/g, "")}`;

export interface Experience {
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface Course {
  name: string;
  shortName: string;
  platform: string;
  date: string;
  hours: number;
  credentialId: string;
  url: string;
  image: string;
}

export const experience = profileData.experience as Experience[];
export const courses = profileData.courses as Course[];

export type SkillLevel = "Advanced" | "Intermediate";
export type SkillIcon = "palette" | "clapperboard" | "code" | "smartphone" | "pen" | "sparkles";
export type SkillTone = "charcoal" | "lavender" | "yellow" | "butter" | "paper" | "plain";

export interface Skill {
  id: string;
  title: string;
  level: SkillLevel;
  tools: string[];
  focus: string[];
  icon: SkillIcon;
  tone: SkillTone;
}

export const skills = skillsData as Skill[];

export const toolCount = new Set(skills.flatMap((skill) => skill.tools)).size;

export type ServiceIcon = "palette" | "pen" | "motion" | "code";
export type ServiceTone = "indigo" | "lavender" | "yellow" | "charcoal";

export interface Service {
  id: string;
  title: string;
  body: string;
  icon: ServiceIcon;
  tone: ServiceTone;
}

export const services: Service[] = [
  {
    id: "brand",
    title: "Brand identity design",
    body: "Logos, palettes, packaging, print.",
    icon: "palette",
    tone: "indigo",
  },
  {
    id: "interface",
    title: "Digital interface design",
    body: "UI kits, prototypes, design systems.",
    icon: "pen",
    tone: "lavender",
  },
  {
    id: "multimedia",
    title: "Multimedia content",
    body: "Motion graphics, video editing, VFX.",
    icon: "motion",
    tone: "yellow",
  },
  {
    id: "web",
    title: "Web application development",
    body: "Custom full-stack web apps.",
    icon: "code",
    tone: "charcoal",
  },
];

export type PrincipleIcon = "listen" | "design" | "deliver";

export interface Principle {
  id: string;
  title: string;
  body: string;
  icon: PrincipleIcon;
}

export const principles: Principle[] = [
  { id: "listen", title: "Listen first", body: "Understand your goals and audience.", icon: "listen" },
  { id: "design", title: "Design deliberately", body: "Create purposeful, functional solutions.", icon: "design" },
  { id: "deliver", title: "Deliver cleanly", body: "Present finished work, ready to implement.", icon: "deliver" },
];

export interface ProcessStep {
  id: string;
  name: string;
  body: string;
}

export const processSteps: ProcessStep[] = [
  { id: "discovery", name: "Discovery", body: "We discuss your goals and audience." },
  { id: "research", name: "Research", body: "Analyze your market and shape concepts." },
  { id: "design", name: "Design", body: "Create and refine concepts." },
  { id: "development", name: "Development", body: "Build the final design." },
  { id: "delivery", name: "Delivery", body: "Deliver final assets and documentation." },
];

export const availableFor = [
  "Brand identity design",
  "UI/UX design for web and mobile",
  "Video editing and motion graphics",
  "Custom web applications",
  "AI-powered workflow consultation",
];

export const projectTypes = [
  "Branding / Identity",
  "Web Design",
  "App Design",
  "Video / Motion Graphics",
  "Website Development",
  "Other",
];

export type ProjectCategory = "print" | "web";
export type ProjectTone = "paper" | "lilac" | "butter";

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  client: string;
  category: ProjectCategory;
  categoryLabel: string;
  role: string;
  via?: string;
  description: string;
  tags: string[];
  image: string;
  width: number;
  height: number;
  alt: string;
  tone: ProjectTone;
  wide?: boolean;
}

const DESIGNER_AT_AGENCY = "Senior Graphic Designer";
const SOLO_BUILDER = "Designer & Developer";

export const projects: Project[] = [
  {
    id: "daikin-smart-cooling",
    title: "Daikin: Smart Cooling",
    shortTitle: "Smart Cooling",
    client: "Daikin",
    category: "print",
    categoryLabel: "Wall branding",
    role: DESIGNER_AT_AGENCY,
    via: "Unique Digital",
    description:
      "Wall branding for Daikin’s Smart Cooling freezer, built around a chest freezer on ice, feature icons and a bold “2 in 1” callout.",
    tags: ["Wall branding", "Product campaign", "Layout"],
    image: "/work/daikin-smart-cooling.jpg",
    width: 1800,
    height: 1080,
    alt: "Daikin Smart Cooling wall branding showing a chest freezer on ice with feature icons",
    tone: "lilac",
  },
  {
    id: "daikin-one-cooling",
    title: "Daikin: One Nation, One Cooling",
    shortTitle: "One Cooling",
    client: "Daikin",
    category: "print",
    categoryLabel: "Store branding",
    role: DESIGNER_AT_AGENCY,
    via: "Unique Digital",
    description:
      "Store branding for Daikin’s cooling range, led by “One Nation. One Cooling Solution.” above a product grid of eight home and commercial units.",
    tags: ["Store branding", "Product range", "Typography"],
    image: "/work/daikin-one-cooling.jpg",
    width: 847,
    height: 1123,
    alt: "Daikin One Nation One Cooling Solution store branding above a grid of eight cooling products",
    tone: "paper",
  },
  {
    id: "daikin-navratri-leaflet",
    title: "Daikin: Navratri Leaflet",
    shortTitle: "Navratri Leaflet",
    client: "Daikin",
    category: "print",
    categoryLabel: "Festive leaflet",
    role: DESIGNER_AT_AGENCY,
    via: "Unique Digital",
    description:
      "Festive leaflet for Daikin’s Navratri offers, led by a “Happy Navratri” masthead above an air conditioner and panels for a green exchange up to ₹6,500, easy EMI, warranty and installation.",
    tags: ["Festive leaflet", "Retail offer", "Print campaign"],
    image: "/work/daikin-navratri-leaflet.jpg",
    width: 946,
    height: 1338,
    alt: "Daikin Happy Navratri festive leaflet with an air conditioner and offer panels for exchange, EMI and warranty",
    tone: "butter",
  },
  {
    id: "mg-world",
    title: "MG World: AI Resume Builder",
    shortTitle: "AI Resume Builder",
    client: "MG World",
    category: "web",
    categoryLabel: "Web app",
    role: SOLO_BUILDER,
    description:
      "AI resume builder designed and built solo, from UI to live server deployment: a two-line headline, an avatar strip and twin calls to action.",
    tags: ["Web design", "Full-stack build", "AI product"],
    image: "/work/mg-world.png",
    width: 1365,
    height: 680,
    alt: "MG World landing page with the headline Land your dream job with AI-powered resumes",
    tone: "lilac",
  },
  {
    id: "postler",
    title: "Postler: Social Media Scheduler",
    shortTitle: "Social Scheduler",
    client: "Postler",
    category: "web",
    categoryLabel: "Web app",
    role: SOLO_BUILDER,
    description:
      "Social media scheduler designed and built solo, from UI to live server deployment, around a two-tone headline, soft grid and clear trial path.",
    tags: ["Web design", "Full-stack build", "SaaS"],
    image: "/work/postler.png",
    width: 1365,
    height: 678,
    alt: "Postler landing page with the headline Schedule smarter. Grow faster.",
    tone: "butter",
  },
  {
    id: "sharegb",
    title: "sharegb: File Sharing",
    shortTitle: "File Sharing",
    client: "sharegb",
    category: "web",
    categoryLabel: "Web app",
    role: SOLO_BUILDER,
    description:
      "File-sharing site designed and built solo, from UI to live server deployment, with a lavender canvas, an upload panel and plain limits: up to 3 GB per file.",
    tags: ["Web design", "Full-stack build", "SaaS"],
    image: "/work/sharegb.png",
    width: 1365,
    height: 682,
    alt: "sharegb landing page with an upload panel and the headline Files ready, set, share.",
    tone: "paper",
  },
  {
    id: "aditya-birla-gold-loan",
    title: "Aditya Birla Capital: Gold Loan",
    shortTitle: "Gold Loan",
    client: "Aditya Birla Capital",
    category: "print",
    categoryLabel: "Glow sign board",
    role: DESIGNER_AT_AGENCY,
    via: "Unique Digital",
    description:
      "Glow sign board creative for Aditya Birla Capital’s new Gold Loan branch, pairing the English logo lock-up with Telugu headline panels on red.",
    tags: ["Glow sign board", "New branch", "Bilingual"],
    image: "/work/aditya-birla-gold-loan.png",
    width: 1339,
    height: 171,
    alt: "Aditya Birla Capital Gold Loan glow sign board with English and Telugu panels",
    tone: "paper",
    wide: true,
  },
];

export const projectFilters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "print", label: "Print & brand" },
  { id: "web", label: "Web" },
];

export const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT ?? "";
