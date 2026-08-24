import type { LucideIcon } from "lucide-react";
import {
  Award,
  BriefcaseBusiness,
  Cpu,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Medal,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";

export type NavItem = {
  id: string;
  label: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  dates: string;
  meta: string;
  bullets: string[];
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

export type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  dates: string;
  outcome: string[];
};

export type Project = {
  title: string;
  subtitle: string;
  metric: string;
  summary: string;
  details: string[];
  tags: string[];
  pdf: string;
};

export type RecognitionItem = {
  title: string;
  detail?: string;
  icon: LucideIcon;
  pdf?: string;
};

export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "patents", label: "Patents" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

export const contactLinks = {
  email: "lhalith_chandran@berkeley.edu",
  phone: "+1 (510) 684-6208",
  linkedin: "linkedin.com/in/lhalith",
  location: "Berkeley, CA",
};

// export const heroStats = [
//   { label: " ", value: "M.S. Chemical Engineering" },
//   { label: " ", value: "University of California, Berkeley" },
//   { label: "MS GPA", value: "3.883" },
// ];

export const education: EducationItem[] = [
  {
    institution: "University of California, Berkeley",
    degree: "MS Chemical Engineering, Product Development Program",
    dates: "Aug 2025-May 2026",
    meta: "GPA 3.883",
    bullets: [
      "Coursework: Nanoscale Fabrication, MEMS, Additive Manufacturing of Advanced Materials, Deep Tech Commercialization & New Product Development",
    ],
  },
  {
    institution: "Sri Sivasubramaniya Nadar College of Engineering",
    degree: "B.Tech Chemical Engineering",
    dates: "Jun 2021-Jun 2025",
    meta: "University's Best Outgoing Student Coordinator",
    bullets: [
      "Led academic and cross-functional student initiatives while building a chemical engineering foundation.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Semiconductor Process Engineering",
    icon: Cpu,
    skills: [
      "Wafer Processing",
      "Photolithography",
      "Mask Design",
      "Thermal Oxidation",
      "Diffusion",
      "CVD",
      "PVD",
      "Etching",
      "Cleanroom Protocols",
      "Piezoelectric MEMS",
      "CMOS Energy Harvester Design",
    ],
  },
  {
    title: "Lithium Extraction & Separation",
    icon: Layers3,
    skills: [
      "Direct Lithium Extraction (DLE)",
      "Adsorption & Ion Exchange Systems",
      "Brine/Produced Water Processing",
      "Pretreatment",
      "Purification",
      "Process Flow Diagrams (PFD)",
    ],
  },
  {
    title: "Additive Manufacturing & Process Control",
    icon: Sparkles,
    skills: [
      "LPBF",
      "FDM",
      "SLA",
      "DLP",
      "SLS",
      "Polymer Laser Fusion",
      "SPC",
      "DOE",
      "RCA",
    ],
  },
  {
    title: "Tools & Software",
    icon: Microscope,
    skills: [
      "MATLAB",
      "COMSOL",
      "K-Layout (MEMS)",
      "NX CAD",
      "Aspen Plus",
      "HYSYS",
      "TEA",
      "LCA",
      "SEM",
      "XRD",
    ],
  },
];

export const experiences: ExperienceItem[] = [
    {
    role: "Founding Engineer",
    organization: "Artefact",
    location: "San Francisco Bay Area, USA",
    dates: "July 2026 - Present",
    outcome: [
      // Add your responsibilities and achievements here
    ],
  },
  {
  role: "Project Associate",
  organization: "Mariana Minerals",
  location: "San Francisco, USA",
  dates: "Jan 2026 - May 2026",
  outcome: [
    "Reduced projected CAPEX by 45% from $22 million to $12 million by optimizing the process design of a 20,000 barrels-per-day modular Direct Lithium Extraction (DLE) spoke.",
    "Redesigned the process flow diagram by evaluating alternative pretreatment, purification, and reverse osmosis configurations to improve cost and operational efficiency.",
    "Assessed multiple separation technologies, including Dissolved Air Flotation (DAF), Hydrocyclones, Tricanter Centrifuges, and Reverse Osmosis systems, to identify cost-effective process alternatives.",
    "Performed techno-economic analysis using process flow diagrams, stream tables, vendor data, literature reviews, and expert consultations to validate engineering recommendations.",
    "Developed modular deployment strategies and identified key capital cost drivers to improve the commercial viability of remote Direct Lithium Extraction facilities.",
  ],
  },
  {
    role: "Product Development Consultant",
    organization: "Aveniya",
    location: "San Jose, USA",
    dates: "Jan 2026-May 2026",
    outcome:[
      "⁠Conceptualized and developed a novel vacuum assisted CPAP mask using additive manufacturing and proprietary MicroFusion technology to improve patient comfort and eliminate conventional headgear.",
      "⁠Developed go to market strategies and evaluated commercialization opportunities across the medical, semiconductor, defense, and optical industries.",
      "⁠Performed technology assessment and market analysis to identify high value applications, competitive positioning, and product commercialization pathways.",
      "⁠Developed risk mitigation strategies for product development and commercialization to support successful product launch."
    ]
  },
  {
    role: "Research Intern",
    organization: "IIT Madras",
    location: "Chennai, India",
    dates: "Aug 2024-Jun 2025",
    outcome:[
      "⁠  ⁠Investigated carbon dioxide absorption kinetics using biodegradable amino acid based solvents enhanced with functionalized silica nanoparticles to develop sustainable carbon capture technologies.",
      "⁠  ⁠Designed and conducted high pressure absorption experiments to evaluate CO2 capture performance, absorption kinetics, and equilibrium behavior across multiple solvent formulations.",
      "⁠  ⁠Developed industrial scale process flow diagrams and performed material balance, energy balance, and absorber and stripper column design for carbon capture process scale up.",
      "⁠  ⁠Evaluated solvent performance using kinetic analysis, absorption rate calculations, and area under the rate curve to identify optimal solvent systems for enhanced CO2 capture.",
      "⁠  ⁠Demonstrated up to 42.87% CO2 capture efficiency through optimized solvent formulations, highlighting the potential of nanoparticle enhanced solvent systems for industrial carbon capture applications."
    ],
  },
  {
    role: "Project Associate",
    organization: "Siemens & TANSAM",
    location: "Chennai, India",
    dates: "Sep 2024-Dec 2024",
    outcome:[
      "Developed advanced material components using NX CAD and additive manufacturing; improved Inconel post-processing durability via trivalent chromium electroplating.",
]},
  {
    role: "R&D Engineer Intern",
    organization: "Naagg Electroplaters",
    location: "Chennai, India",
    dates: "Jun 2022-Jun 2024",
    outcome:["Developed a patent filed trivalent chromium electroplating process for biodegradable polymer substrates, replacing conventional hexavalent chromium while improving process sustainability.",
              "⁠  ⁠Engineered a novel electroplating workflow using conductive silver ink and multi layer copper, nickel, and trivalent chromium deposition to metallize 3D printed biodegradable polymers. ",
              "⁠  ⁠Validated coating performance through ASTM B571 adhesion, ASTM B487 coating thickness, and 96 hour corrosion resistance testing, demonstrating robust coating quality for engineering applications.",
              "⁠  ⁠Optimized electroplating process parameters to achieve uniform coating thickness, enhanced adhesion, corrosion resistance, and surface finish across complex polymer geometries.",
              "⁠  ⁠Collaborated with IIT Madras to translate laboratory research into a patent filed technology with applications in automotive, consumer products, and sustainable manufacturing."
    ]
  },
  {
    role: "Summer Intern",
    organization: "Chennai Petroleum Corporation Limited",
    location: "Chennai, India",
    dates: "Jun 2024-Jul 2024",
    outcome:["Gained comprehensive exposure to refinery operations, including Crude Distillation (CDU), Fluid Catalytic Cracking (FCCU), Delayed Coking (DCU), Wax Production, and Sulphur Recovery Units (SRU)",
            "Analyzed production planning and refinery optimization strategies involving demand forecasting, feedstock selection, inventory management, process efficiency, and cost optimization."]    
  },
];

export const projects: Project[] = [
  {
    title: "MEMS Energy Harvester",
    subtitle: "CMOS-Compatible",
    metric: "AlN thin-film deposition",
    summary:
      "Designed a multilayer surface micromachining process for a piezoelectric MEMS energy harvester with polysilicon structural layers and sacrificial oxide release.",
    details: [
      "⁠Designed a CMOS compatible piezoelectric MEMS cantilever using the PiezoMUMPs process for micro scale vibration energy harvesting.",
      "Developed a complete five mask microfabrication layout comprising PADOXIDE, PZFILM, PADMETAL, SOI, and TRENCH layers, ensuring compliance with PiezoMUMPs design rules.",
      "⁠Designed an SOI based cantilever with an AlN piezoelectric layer and proof mass to enhance bending strain, electromechanical coupling, and energy harvesting performance.",
      "⁠Performed analytical modeling and COMSOL Multiphysics simulations to evaluate resonant frequency, stress distribution, displacement, voltage output, and harvested power.",
      "⁠Validated the MEMS design with a predicted first resonant frequency of 4.78 kHz, generating an open circuit voltage of 3.4 mV and a peak power output of 0.55 nW."
    ],
    tags: ["MEMS", "CMOS", "K-Layout", "AlN", "Process Flow"],
    pdf: "/projects/mems-energy-harvester.pdf",
  },
  {
    title: "Metal Additive Manufacturing",
    subtitle: "316L LPBF",
    metric: "Process-structure-property",
    summary:
      "Fabricated a high shock-absorbing 316L stainless steel lattice structure via Laser Powder Bed Fusion while varying process parameters.",
    details: [
      "⁠Investigated the influence of laser power and build orientation on the microstructure and mechanical performance of LPBF fabricated 316L stainless steel lattice structures.",
      "⁠Analyzed process–structure–property relationships using SEM characterization and tensile testing to correlate melt pool behavior, grain morphology, and defect formation with mechanical properties.",
      "⁠Identified the effects of insufficient and excessive laser power on porosity, thermal stress, and surface defects, recommending an optimized processing window to improve part quality.",
      "⁠Evaluated the influence of build orientation on strength and ductility, recommending a 30° to 60° printing angle to achieve an optimal balance of mechanical performance.",
      "⁠Proposed post processing strategies, including heat treatment, hot isostatic pressing, and surface finishing, to reduce defects and further enhance the mechanical performance of LPBF components."
    ],
    tags: ["LPBF", "316L", "DOE", "Lattice", "Materials"],
    pdf: "/projects/metal-additive-manufacturing.pdf",
  },
];

export const patents: RecognitionItem[] = [
  {
    title: "Method for Electroplating Chromium on Biodegradable Polymer Substrate",
    detail: "Indian Patent No. 202441073819",
    icon: ShieldCheck,
  },
  {
    title: "Semiconductor Fabrication 101",
    detail: "Intel Corporation / Purdue University / UT Austin",
    icon: Award,
    pdf: "Semiconductor Certificate.pdf",
  },
];

export const awards: RecognitionItem[] = [
  { title: "HELIYON Journal Award", detail: "Cell Press Poster Presentation", icon: Medal },
  { title: "BITS Pilani National Chemical Conference", detail: "Third Place", icon: Award },
  {
    title: "IUPAC Green Chemistry Conference & ICECEES Energy Conference",
    detail: "Oral Presentation",
    icon: Microscope,
  },
  { title: "Captain, Inter-University Cricket Team", icon: Trophy },
  { title: "NSO Volunteer", detail: "80 hours", icon: MapPin },
  {
    title: "Overall Coordinator, Instincts 2025",
    detail: "Led 500+ volunteers, 20+ teams, 30K+ footfall from 250+ colleges",
    icon: GraduationCap,
  },
];

export const quickContacts = [
  { label: contactLinks.email, href: `mailto:${contactLinks.email}`, icon: Mail },
  { label: contactLinks.phone, href: "tel:+15106846208", icon: Phone },
  { label: contactLinks.linkedin, href: "https://linkedin.com/in/lhalith", icon: Linkedin },
];
