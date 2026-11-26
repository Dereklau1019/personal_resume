import clpLogo from "../images/company/clp_logo.png";
import dsdLogo from "../images/company/dsd_logo.png";
import edpsLogo from "../images/company/edps_logo.png";
import fwdLogo from "../images/company/fwd_logo.svg";
import hkiaLogo from "../images/company/hkia_logo.png";
import hkjcLogo from "../images/company/hkjc_logo.png";
import hkpcLogo from "../images/company/hkpc_logo.png";
import investHkLogo from "../images/company/investhk_logo.svg";
import linkReitLogo from "../images/company/link_reit_logo.png";
import mlmLogo from "../images/company/mlm_logo.png";
import mtrLogo from "../images/company/mtr_logo.png";
import towngasLogo from "../images/company/towngas_logo.png";
import vtcLogo from "../images/company/vtc_logo.png";

export interface Project {
  shortName: string;
  fullName: string;
  nameZh: string;
  officialWebsite: string;
  logoUrl: string;
  logoSurface?: "cream" | "ink";
  category: string;
  sector: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const projectSectors = [
  "Transport",
  "Energy",
  "Public",
  "Finance",
  "Property",
  "Education",
  "Community",
  "Technology",
] as const;

export const projects: Project[] = [
  {
    shortName: "HKIA",
    fullName: "Hong Kong International Airport",
    nameZh: "香港國際機場",
    officialWebsite: "https://www.hongkongairport.com/",
    logoUrl: hkiaLogo,
    category: "Operations portal",
    sector: "Transport",
    summary: "A structured digital workspace for high-volume airport operations and internal collaboration.",
    highlights: [
      "A calmer workspace for teams dealing with high-volume operational information.",
      "Shared structure so updates are easier to find and hand over.",
    ],
    technologies: ["SharePoint", "React", "Azure"],
  },
  {
    shortName: "CLP",
    fullName: "China Light and Power Company",
    nameZh: "中華電力",
    officialWebsite: "https://www.clp.com.hk/zh/index",
    logoUrl: clpLogo,
    category: "Enterprise intranet",
    sector: "Energy",
    summary: "Role-based tools and content flows that make complex internal information easier to find.",
    highlights: [
      "Role-aware navigation for a large internal information set.",
      "Content flows designed to stay maintainable after launch.",
    ],
    technologies: ["SPFx", "PnPjs", "Fluent UI"],
  },
  {
    shortName: "MTR",
    fullName: "Mass Transit Railway Corporation",
    nameZh: "港鐵",
    officialWebsite: "https://www.mtr.com.hk/en/customer/main/index.html",
    logoUrl: mtrLogo,
    category: "Service platform",
    sector: "Transport",
    summary: "Reliable interface systems built around clear handoffs, service updates and operational data.",
    highlights: [
      "Interfaces organised around service updates and clear operational handoffs.",
      "Built with reliability in mind for teams that cannot afford ambiguity.",
    ],
    technologies: ["ASP.NET", "C#", "SQL Server"],
  },
  {
    shortName: "MLM",
    fullName: "Macao Light Rapid Transit Corporation",
    nameZh: "澳門輕軌",
    officialWebsite: "https://www.mlm.com.mo/en/index.html",
    logoUrl: mlmLogo,
    category: "Digital workplace",
    sector: "Transport",
    summary: "A responsive, multilingual foundation for teams working across transport operations.",
    highlights: [
      "A responsive base for people working across more than one language.",
      "Layouts that stay understandable on the move and at a desk.",
    ],
    technologies: ["React", "TypeScript", "Azure"],
  },
  {
    shortName: "HKJC",
    fullName: "The Hong Kong Jockey Club",
    nameZh: "香港賽馬會",
    officialWebsite: "https://www.hkjc.com/home/english/index.aspx",
    logoUrl: hkjcLogo,
    category: "Content ecosystem",
    sector: "Community",
    summary: "Reusable components and maintainable content structures for a large organisation.",
    highlights: [
      "Reusable pieces so a large content ecosystem stays consistent.",
      "Structures editors can extend without starting from scratch.",
    ],
    technologies: ["SharePoint", "REST API", "MUI"],
  },
  {
    shortName: "Towngas",
    fullName: "The Hong Kong and China Gas Company",
    nameZh: "香港中華煤氣",
    officialWebsite: "https://www.towngas.com/en/",
    logoUrl: towngasLogo,
    category: "Internal tooling",
    sector: "Energy",
    summary: "Practical tooling that reduces manual steps and creates a more consistent team experience.",
    highlights: [
      "Small tools that remove repeated manual steps.",
      "A more even experience from one team workflow to the next.",
    ],
    technologies: ["Workflows", "PowerShell", "GraphQL"],
  },
  {
    shortName: "DSD",
    fullName: "Drainage Services Department",
    nameZh: "渠務署",
    officialWebsite: "https://www.dsd.gov.hk/EN/Home/index.html",
    logoUrl: dsdLogo,
    category: "Public sector",
    sector: "Public",
    summary: "Information architecture and interface patterns for a broad public-service audience.",
    highlights: [
      "Information architecture aimed at a broad public audience.",
      "Interface patterns that favour clarity and accessibility.",
    ],
    technologies: ["Accessibility", "CMS", "CSS3"],
  },
  {
    shortName: "LINK REIT",
    fullName: "Link Real Estate Investment Trust",
    nameZh: "領展",
    officialWebsite: "https://www.linkreit.com/en/",
    logoUrl: linkReitLogo,
    category: "Property platform",
    sector: "Property",
    summary: "A polished content experience connecting portfolio information with everyday users.",
    highlights: [
      "Portfolio content presented in a way everyday visitors can scan.",
      "A polished layer between property information and the people using it.",
    ],
    technologies: ["JavaScript", "UI systems", "SEO"],
  },
  {
    shortName: "VTC",
    fullName: "The Vocational Training Council",
    nameZh: "職業訓練局",
    officialWebsite: "https://www.vtc.edu.hk/home/en/",
    logoUrl: vtcLogo,
    category: "Education portal",
    sector: "Education",
    summary: "A flexible platform approach for education teams, content owners and learners.",
    highlights: [
      "A flexible setup for education teams, content owners and learners.",
      "Responsive patterns that leave room for the content to change.",
    ],
    technologies: ["React", "Firebase", "Responsive UI"],
  },
  {
    shortName: "FWD",
    fullName: "FWD Group Holdings Limited",
    nameZh: "富衛集團",
    officialWebsite: "https://www.fwd.com/",
    logoUrl: fwdLogo,
    category: "Insurance platform",
    sector: "Finance",
    summary: "Colleague-facing structure for a pan-Asian insurer, so product information and internal tools are easier to reach.",
    highlights: [
      "Content arranged for teams working across a large insurance organisation.",
      "Interface patterns that keep complex product information easier to scan.",
    ],
    technologies: ["SharePoint", "React", "SPFx"],
  },
  {
    shortName: "InvestHK",
    fullName: "Invest Hong Kong",
    nameZh: "投資推廣署",
    officialWebsite: "https://www.investhk.gov.hk/",
    logoUrl: investHkLogo,
    category: "Investment promotion",
    sector: "Public",
    summary: "A public information path for people exploring Hong Kong, with hierarchy that stays readable in more than one language.",
    highlights: [
      "Page structure aimed at an international investment audience.",
      "Bilingual content kept clear from the first scan through to the detail.",
    ],
    technologies: ["Accessibility", "CMS", "React"],
  },
  {
    shortName: "EDPS",
    fullName: "EDPS Systems Limited",
    nameZh: "電腦系統有限公司",
    officialWebsite: "https://www.edps.com.hk/",
    logoUrl: edpsLogo,
    logoSurface: "ink",
    category: "Technology services",
    sector: "Technology",
    summary: "Delivery support across enterprise systems, connecting the interface people use with the services behind it.",
    highlights: [
      "Practical systems work for teams operating in complex IT environments.",
      "A consistent handoff between the screen and the service layer.",
    ],
    technologies: ["ASP.NET", "C#", "SQL Server"],
  },
  {
    shortName: "HKPC",
    fullName: "Hong Kong Productivity Council",
    nameZh: "香港生產力促進局",
    officialWebsite: "https://www.hkpc.org/",
    logoUrl: hkpcLogo,
    category: "Innovation portal",
    sector: "Public",
    summary: "Programme and knowledge content shaped so staff and public visitors can both find the next useful step.",
    highlights: [
      "Content structures that can grow with training and industry programmes.",
      "Responsive patterns for both internal teams and public visitors.",
    ],
    technologies: ["SharePoint", "TypeScript", "Azure"],
  },
];
