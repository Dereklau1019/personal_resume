import clpLogo from "../images/company/clp_logo.png";
import dsdLogo from "../images/company/dsd_logo.png";
import hkiaLogo from "../images/company/hkia_logo.png";
import hkjcLogo from "../images/company/hkjc_logo.png";
import linkReitLogo from "../images/company/link_reit_logo.png";
import mlmLogo from "../images/company/mlm_logo.png";
import mtrLogo from "../images/company/mtr_logo.png";
import towngasLogo from "../images/company/towngas_logo.png";
import vtcLogo from "../images/company/vtc_logo.png";

export interface Project {
  shortName: string;
  fullName: string;
  officialWebsite: string;
  logoUrl: string;
  category: string;
  summary: string;
  technologies: string[];
}

export const projects: Project[] = [
  {
    shortName: "HKIA",
    fullName: "Hong Kong International Airport",
    officialWebsite: "https://www.hongkongairport.com/",
    logoUrl: hkiaLogo,
    category: "Operations portal",
    summary: "A structured digital workspace for high-volume airport operations and internal collaboration.",
    technologies: ["SharePoint", "React", "Azure"],
  },
  {
    shortName: "CLP",
    fullName: "China Light and Power Company",
    officialWebsite: "https://www.clp.com.hk/zh/index",
    logoUrl: clpLogo,
    category: "Enterprise intranet",
    summary: "Role-based tools and content flows that make complex internal information easier to find.",
    technologies: ["SPFx", "PnPjs", "Fluent UI"],
  },
  {
    shortName: "MTR",
    fullName: "Mass Transit Railway Corporation",
    officialWebsite: "https://www.mtr.com.hk/en/customer/main/index.html",
    logoUrl: mtrLogo,
    category: "Service platform",
    summary: "Reliable interface systems built around clear handoffs, service updates and operational data.",
    technologies: ["ASP.NET", "C#", "SQL Server"],
  },
  {
    shortName: "MLM",
    fullName: "Macao Light Rapid Transit Corporation",
    officialWebsite: "https://www.mlm.com.mo/en/index.html",
    logoUrl: mlmLogo,
    category: "Digital workplace",
    summary: "A responsive, multilingual foundation for teams working across transport operations.",
    technologies: ["React", "TypeScript", "Azure"],
  },
  {
    shortName: "HKJC",
    fullName: "The Hong Kong Jockey Club",
    officialWebsite: "https://www.hkjc.com/home/english/index.aspx",
    logoUrl: hkjcLogo,
    category: "Content ecosystem",
    summary: "Reusable components and maintainable content structures for a large organisation.",
    technologies: ["SharePoint", "REST API", "MUI"],
  },
  {
    shortName: "Towngas",
    fullName: "The Hong Kong and China Gas Company",
    officialWebsite: "https://www.towngas.com/en/",
    logoUrl: towngasLogo,
    category: "Internal tooling",
    summary: "Practical tooling that reduces manual steps and creates a more consistent team experience.",
    technologies: ["Workflows", "PowerShell", "GraphQL"],
  },
  {
    shortName: "DSD",
    fullName: "Drainage Services Department",
    officialWebsite: "https://www.dsd.gov.hk/EN/Home/index.html",
    logoUrl: dsdLogo,
    category: "Public sector",
    summary: "Information architecture and interface patterns for a broad public-service audience.",
    technologies: ["Accessibility", "CMS", "CSS3"],
  },
  {
    shortName: "LINK REIT",
    fullName: "Link Real Estate Investment Trust",
    officialWebsite: "https://www.linkreit.com/en/",
    logoUrl: linkReitLogo,
    category: "Property platform",
    summary: "A polished content experience connecting portfolio information with everyday users.",
    technologies: ["JavaScript", "UI systems", "SEO"],
  },
  {
    shortName: "VTC",
    fullName: "The Vocational Training Council",
    officialWebsite: "https://www.vtc.edu.hk/home/en/",
    logoUrl: vtcLogo,
    category: "Education portal",
    summary: "A flexible platform approach for education teams, content owners and learners.",
    technologies: ["React", "Firebase", "Responsive UI"],
  },
];
