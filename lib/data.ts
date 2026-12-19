import {
  Server,
  Monitor,
  Database,
  Sparkles,
  BrainCircuit,
  MonitorCog,
  Smartphone,
  Stethoscope,
  MessageSquareText,
  Bot,
  Wrench,
  Layers,
  Table,
  ScanBarcode,
  Boxes,
  CalendarClock,
  Truck,
  ChartColumn,
  CalendarCheck,
  ClipboardList,
  FileBarChart,
  Tablet,
  LayoutDashboard,
  Gauge,
  Code2,
  ShieldCheck,
  Store,
  Workflow,
  Plug,
  Wallet,
  Car,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Muhammad Khalil",
  title: "Full-Stack Software Developer",
  focus: "Backend Engineering & AI Automation",
  location: "Pakistan",
  intro:
    "I build backend systems, full-stack applications and AI-powered products. Most of my work lives on the server side: API design, system architecture and data modelling, with React and React Native on the front when a product needs it.",
};

export const links = {
  email: "khaliltasaduque@hotmail.com",
  github: "https://github.com/MuhammadKhalil531",
  linkedin: "https://www.linkedin.com/in/muhammad-khalil-8b19b1145",
  cv: "/resume/MuhammadKhalil_Resume.pdf",
};

export const about = [
  "I have 5 years and 8 months of development experience across backend systems, SaaS platforms, business applications and automation. I enjoy the parts of a product most people never see: how data is shaped, how services talk to each other, and what happens when a job fails halfway through.",
  "My strongest work is in Node.js and NestJS. I design REST APIs, plan database schemas in PostgreSQL and MongoDB, and move slow work into queues so applications stay fast. On the frontend I work with React, Next.js and React Native.",
  "Recently my focus has shifted toward AI integration. I connect OpenAI, Claude and Gemini to real business workflows using function calling and agent-style pipelines, with background processing to handle long-running tasks reliably.",
];

export const aboutFacts = [
  { label: "Primary focus", value: "Backend engineering & APIs" },
  { label: "Core stack", value: "Node.js · NestJS · TypeScript" },
  { label: "Current direction", value: "LLM integration & automation" },
  { label: "Also comfortable with", value: "React · Next.js · React Native" },
];

export type SkillGroup = { title: string; icon: LucideIcon; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "NestJS", "TypeScript", "REST APIs", "API Architecture"],
  },
  {
    title: "Frontend",
    icon: Monitor,
    items: ["React", "Next.js", "React Native", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Databases & Infrastructure",
    icon: Database,
    items: ["MongoDB", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "AWS", "CI/CD"],
  },
  {
    title: "AI & Automation",
    icon: Sparkles,
    items: [
      "OpenAI API",
      "Claude API",
      "Gemini API",
      "LLM Integration",
      "AI Agents",
      "Function Calling",
      "Workflow Automation",
      "BullMQ",
    ],
  },
];

export const additionalSkills = [
  "Solidity",
  "Ethereum",
  "Polygon",
  "TRON",
  "Bitcoin",
  "Solana SPL",
  "Web3 Integration",
];

export type IconText = { text: string; icon: LucideIcon };
export type FlowStep = { label: string; icon: LucideIcon };

export type Project = {
  name: string;
  tagline: string;
  icon: LucideIcon;
  status?: string;
  alias?: string;
  architecture?: string;
  summary: string;
  flow?: FlowStep[];
  badges?: { label: string; icon: LucideIcon }[];
  highlights: IconText[];
  tech: string[];
};

export const featuredProjects: Project[] = [
  {
    name: "AI Business Research Platform",
    tagline: "Multi-LLM agent system",
    icon: BrainCircuit,
    status: "In development",
    summary:
      "Users describe what they need in plain language; an agent layer plans the search, calls data tools and returns matching businesses worldwide as clean, structured records.",
    flow: [
      { label: "Natural-language query", icon: MessageSquareText },
      { label: "LLM agent (planning)", icon: Bot },
      { label: "Function-calling tools", icon: Wrench },
      { label: "BullMQ workers", icon: Layers },
      { label: "Structured results", icon: Table },
    ],
    highlights: [
      { text: "Multi-LLM layer across OpenAI, Claude and Gemini", icon: Sparkles },
      {
        text: "Long-running research and scraping moved to BullMQ workers so the API stays responsive under load",
        icon: Gauge,
      },
      { text: "Owned end to end: NestJS APIs, React UI and the database design", icon: Code2 },
    ],
    tech: ["NestJS", "TypeScript", "React", "BullMQ", "PostgreSQL", "MongoDB", "OpenAI", "Claude", "Gemini"],
  },
  {
    name: "Elmora",
    tagline: "Electronics retail ERP",
    icon: MonitorCog,
    summary:
      "A cross-platform desktop application for retail operations: sales, inventory, installments and supplier management.",
    flow: [
      { label: "Point of sale", icon: ScanBarcode },
      { label: "Inventory & stock", icon: Boxes },
      { label: "Installments", icon: CalendarClock },
      { label: "Suppliers", icon: Truck },
      { label: "Reports", icon: ChartColumn },
    ],
    highlights: [
      { text: "Local-first desktop app with SQLite through Tauri SQL", icon: Database },
      {
        text: "React 19 and TypeScript UI with Zustand state, Radix UI components and Recharts reporting",
        icon: LayoutDashboard,
      },
      { text: "Forms validated with React Hook Form and Zod", icon: ShieldCheck },
    ],
    architecture: "Local-first desktop application with SQLite integration through Tauri SQL.",
    tech: [
      "React 19",
      "TypeScript",
      "Tauri 2",
      "Rust",
      "SQLite",
      "Vite 8",
      "Tailwind CSS 4",
      "Zustand",
      "Radix UI",
      "Recharts",
      "React Hook Form",
      "Zod",
      "React Router",
    ],
  },
  {
    name: "Zaypi",
    tagline: "Mobile ordering & booking app",
    icon: Smartphone,
    summary:
      "A mobile app that lets small businesses take customer orders and bookings, and manage them from their own business dashboard.",
    badges: [
      { label: "Mobile app", icon: Smartphone },
      { label: "iOS & Android", icon: Tablet },
      { label: "Business dashboard", icon: LayoutDashboard },
    ],
    highlights: [
      { text: "React Native mobile app with a companion web dashboard", icon: Smartphone },
      {
        text: "Built for multiple business categories, such as restaurants, bakeries and salons",
        icon: Store,
      },
      {
        text: "Ordering, appointment booking and daily business overview in one place",
        icon: CalendarCheck,
      },
    ],
    tech: [
      "Node.js",
      "NestJS",
      "TypeScript",
      "React Native",
      "Expo",
      "Next.js",
      "MongoDB",
      "PostgreSQL",
      "Redis",
      "RabbitMQ",
      "Cloudflare R2",
    ],
  },
  {
    name: "Doctrain",
    tagline: "Healthcare automation platform",
    alias: "also NexaClinic",
    icon: Stethoscope,
    summary: "A web platform that automates routine clinic workflows.",
    flow: [
      { label: "Patient booking", icon: CalendarCheck },
      { label: "Reception", icon: ClipboardList },
      { label: "Doctor", icon: Stethoscope },
      { label: "Clinic owner reports", icon: FileBarChart },
    ],
    highlights: [
      { text: "Backend and application architecture for clinic workflows", icon: Workflow },
      { text: "API integrations across the platform", icon: Plug },
    ],
    architecture: "React frontend and NestJS REST API on MongoDB, deployed with Docker, NGINX and PM2.",
    tech: ["React.js", "Node.js", "NestJS", "TypeScript", "MongoDB", "REST APIs", "Docker", "NGINX", "PM2"],
  },
];

export const alsoBuilt: { name: string; line: string; tech: string[]; icon: LucideIcon }[] = [
  {
    name: "Installment Management App",
    line: "React Native app for retailers to manage installment sales.",
    tech: ["React Native", "NestJS", "PostgreSQL"],
    icon: Wallet,
  },
  {
    name: "Car Rental App",
    line: "Bookings, fleet management and Firebase notifications.",
    tech: ["React Native", "NestJS", "PostgreSQL", "Firebase"],
    icon: Car,
  },
];

export type WorkSite = { slug: string; name: string; domain: string; url: string };
export type WorkEntry = {
  org: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  tech: string[];
  sites?: WorkSite[];
};

const site = (slug: string, name: string, domain: string, url: string): WorkSite => ({
  slug,
  name,
  domain,
  url,
});

export const work: WorkEntry[] = [
  {
    org: "Datazoro",
    role: "Full-Stack Software Developer",
    period: "Mar 2026 to Present",
    location: "Remote",
    points: [
      "Built an in-house AI research platform (in development) where users describe needs in plain language and get matching businesses worldwide as structured data",
      "Owned it end to end: NestJS APIs, React frontend, database design, and a multi-LLM agent layer (OpenAI, Claude, Gemini) using function calling",
      "Moved long-running research and scraping jobs to BullMQ workers to keep the API responsive under load",
      "Built an AI-assisted trading bot: AI proposes setups, validation engines check indicators and risk rules, and orders execute with stop-loss handling and logging",
      "Built React Native apps on NestJS and PostgreSQL: an installment management app for retailers and a car rental app with bookings, fleet management and Firebase notifications",
      "Delivered SaaS features, automations, and CRM, webhook and third-party integrations for international clients on AWS with Docker and CI/CD",
    ],
    tech: ["Node.js", "NestJS", "TypeScript", "React", "React Native", "OpenAI", "Claude", "Gemini", "BullMQ", "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker"],
  },
  {
    org: "Indexx.ai",
    role: "Software Developer",
    period: "Oct 2025 to Mar 2026",
    location: "Islamabad",
    points: [
      "Developed NestJS REST and GraphQL APIs for the indexx.ai crypto exchange: wallet management, KYC/KYB compliance and secure transaction processing",
      "Contributed to the React Native app and React/Redux web frontends",
      "Built backend services for the tokenized-stock investors platform and the bitcoin-yay mining app",
      "Integrated MetaMask, Web3.js and Ethers.js for smart contract interactions",
    ],
    tech: ["Node.js", "NestJS", "GraphQL", "React Native", "Redux", "Firebase", "MongoDB", "PostgreSQL", "Redis", "AWS", "Docker"],
    sites: [
      site("wallstreet-indexx", "Wallstreet by Indexx", "wallstreet.indexx.ai", "https://wallstreet.indexx.ai/"),
      site("indexx", "Indexx.ai", "indexx.ai", "https://indexx.ai"),
      site("bitcoinyay", "BitcoinYay", "bitcoinyay.com", "https://www.bitcoinyay.com/"),
    ],
  },
  {
    org: "InvoZone",
    role: "Software Developer",
    period: "Feb 2025 to Sep 2025",
    location: "Islamabad",
    points: [
      "Built Node.js backend APIs for IncorpoRight, a multi-organization Hyperledger Fabric application, with core business logic and role-based access control",
      "Designed the backend of Web Pilot, a real-time multiplayer card game, with Express.js and WebSockets",
      "Optimized MongoDB schemas for game and player data and implemented Apple and Google OAuth",
      "Deployed Dockerized services to AWS staging and production and maintained CI/CD pipelines",
    ],
    tech: ["Node.js", "Express.js", "Hyperledger Fabric", "MongoDB", "Redis", "WebSocket", "OAuth", "AWS", "Docker", "Kubernetes"],
    sites: [site("incorporight", "IncorpoRight", "incorporight.com", "https://incorporight.com/")],
  },
  {
    org: "DigiNative",
    role: "Blockchain Developer",
    period: "Jan 2024 to Jan 2025",
    location: "Lahore",
    points: [
      "Architected backend integrations for the DroppGroup NFT ecosystem on Polygon and Bitcoin Ordinals",
      "Built Node.js REST APIs connecting the frontend to smart contracts and off-chain data, with Redis caching for high-traffic reads",
      "Developed Solidity contracts and Web3 integrations for minting, marketplace listings and on-chain transactions",
      "Ran a full Bitcoin node on AWS EC2 to index Ordinals data; containerized services with Docker on AWS (EC2, S3)",
    ],
    tech: ["Node.js", "Solidity", "Web3.js", "Ethers.js", "Polygon", "Redis", "AWS", "Docker"],
    sites: [site("droppgroup", "DroppGroup", "droppgroup.xyz", "https://droppgroup.xyz/")],
  },
  {
    org: "InvoZone",
    role: "Blockchain Engineer",
    period: "Aug 2022 to Oct 2023",
    location: "Lahore",
    points: [
      "Private Hyperledger Fabric network: REST APIs integrating it with enterprise systems, chaincode for business logic, and a Dockerized deployment on AWS",
      "Hospital Management System: backend architecture, NestJS APIs and third-party integrations",
      "Predictive rewards system: Polygon smart contracts and Node.js Web3 integration",
      "DeFi arbitrage bot using flash loans (Aave, Uniswap) with real-time price monitoring across exchanges",
      "Maintained CI/CD pipelines and MongoDB data models across projects",
    ],
    tech: ["Node.js", "NestJS", "Hyperledger Fabric", "Solidity", "Polygon", "MongoDB", "Redis", "AWS", "Docker"],
    sites: [site("dog-race-stunt-show", "Dog racing games - dog game 3d", "Google Play", "https://play.google.com/store/apps/details?id=com.gamesgear.dog.race.stunt.show")],
  },
  {
    org: "OptimusFox",
    role: "Blockchain Developer",
    period: "Nov 2021 to Aug 2022",
    location: "Lahore",
    points: [
      "Developed Node.js services and MongoDB models for NFT marketplace users, listings and transactions",
      "Wrote ERC-721 and ERC-20 contracts with staking, rewards and auction logic, tested with Hardhat and Foundry",
      "Built Web3 integrations connecting client apps to the contracts, deployed on AWS with Docker",
    ],
    tech: ["Node.js", "Solidity", "Web3.js", "Hardhat", "Foundry", "MongoDB", "AWS", "Docker"],
  },
  {
    org: "Digital Research Lab",
    role: "Application Developer",
    period: "Mar 2021 to Sep 2021",
    location: "Islamabad",
    points: ["Developed Java automation modules for ERP setup with PostgreSQL and optimized slow queries"],
    tech: ["Java", "PostgreSQL", "SQL"],
    sites: [site("honeycomb-erp", "Honeycomb ERP Professional", "drl.com.pk", "https://drl.com.pk/honeycomb-erp-professional/")],
  },
];

export const experienceAreas = [
  "Backend and full-stack application development",
  "Node.js and NestJS API development",
  "React frontend development",
  "SaaS platforms and business applications",
  "AI and automation integrations",
  "Database architecture",
  "Cloud deployment and DevOps",
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
