/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, ProjectType, TeamMember, SocialLink, CompanySettings } from "./types";

export const initialCompanySettings: CompanySettings = {
  name: "AL Rahman Construction Company (Private) Limited",
  ceoName: "Mian Niaz Ahmad",
  ceoWhatsapp: "0300-8629627",
  coFounderName: "Ch. Jahanzaib",
  coFounderWhatsapp: "0300-6995644",
  address: "Model City, Syphon Road, Mailsi, District Vehari, Punjab, Pakistan",
  email: "info@alrahmanconstruction.com",
  aboutText: "AL Rahman Construction Company (Private) Limited is a professional construction and development company based in Mailsi, District Vehari. The company provides reliable construction, real estate development, project management, and infrastructure services with a strong focus on quality, trust, and timely delivery."
};

export const initialProjects: Project[] = [
  {
    id: "proj-1",
    name: "Al Rahman Heights - Block A",
    location: "Syphon Road, Mailsi",
    type: ProjectType.COMMERCIAL,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A state-of-the-art multi-story commercial complex featuring modern underground parking, fully ventilated commercial retail outlets, and luxurious office modules.",
    isOngoing: false,
    completionDate: "2025-05-12",
    clientFeedback: {
      clientName: "Sardar Abdul Majid",
      rating: 5,
      feedback: "AL Rahman Construction delivers exactly what they promise. Outstanding structure quality and beautiful finishing work, completed well within the timeline."
    }
  },
  {
    id: "proj-2",
    name: "Model City Executive Villa",
    location: "Model City, Syphon Road, Mailsi",
    type: ProjectType.RESIDENTIAL,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A luxury 1-Kanal dual-story modern classical villa complete with premium marble flooring, custom architectural layouts, beautiful false ceilings, and smart energy solutions.",
    isOngoing: false,
    completionDate: "2025-11-20",
    clientFeedback: {
      clientName: "Chaudhary Nabeel Anwar",
      rating: 5,
      feedback: "The attention to detail in the grey structure and interior finishing was top-notch. Highly professional team, always responding on WhatsApp and resolving concerns."
    }
  },
  {
    id: "proj-3",
    name: "Al Rahman Grand Mall",
    location: "Syphon Road, Mailsi",
    type: ProjectType.COMMERCIAL,
    image: "https://images.unsplash.com/photo-1555636222-cae831e87094?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1555636222-cae831e87094?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
    ],
    description: "The grandest retail and recreational space in Mailsi, District Vehari. This multi-level hub incorporates high-speed elevators, premium showroom ceilings, and modern earthquake-resistant structural columns.",
    isOngoing: true,
    progress: 75,
    expectedCompletion: "2026-12-15"
  },
  {
    id: "proj-4",
    name: "Model City Phase 2 Dev",
    location: "Syphon Road, Mailsi, District Vehari",
    type: ProjectType.DEVELOPMENT,
    image: "https://images.unsplash.com/photo-1531834685032-c34bf0d8b286?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1531834685032-c34bf0d8b286?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A wide-scale land development and society plotting project. Involves installing underground fiber optics, sewerage lines, wide carpeted dual-roads, water filtration plants, and recreational green belts.",
    isOngoing: true,
    progress: 55,
    expectedCompletion: "2027-03-30"
  },
  {
    id: "proj-5",
    name: "Elite Boulevard Commercial Plaza",
    location: "Main Syphon Road, Mailsi",
    type: ProjectType.COMMERCIAL,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Premium office blocks ideal for bank branches, regional corporate offices, and telecommunication customer service hubs.",
    isOngoing: false,
    completionDate: "2025-01-18",
    clientFeedback: {
      clientName: "Mian Sajid Rasool",
      rating: 5,
      feedback: "Best developer in Punjab. The construction speed was spectacular and the building facade has become a landmark on Syphon Road!"
    }
  },
  {
    id: "proj-6",
    name: "Executive Residential Block",
    location: "Model City, Mailsi",
    type: ProjectType.RESIDENTIAL,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A bespoke row of premium 10-Marla housing structures. Optimized ventilation, beautiful courtyard planning, and double-height lobbies designed using modern architectural standards.",
    isOngoing: true,
    progress: 40,
    expectedCompletion: "2026-09-01"
  }
];

export const initialTeamMembers: TeamMember[] = [
  {
    id: "team-1",
    name: "Mian Niaz Ahmad",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80",
    whatsApp: "0300-8629627",
    bio: "Visionary leader, industrialist, and founder of AL Rahman Construction Company (Private) Limited. Over 20 years of experience driving large-scale developmental, infrastructure, and commercial execution projects across Southern Punjab.",
    isFounder: true
  },
  {
    id: "team-2",
    name: "Ch. Jahanzaib",
    role: "Co-Founder & Chief Operating Officer",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80",
    whatsApp: "0300-6995644",
    bio: "Respected co-founder leading business growth, general execution planning, client satisfaction programs, and governmental regulatory liaison structures.",
    isFounder: true
  }
];

export const initialSocialLinks: SocialLink[] = [
  { platform: "WhatsApp", url: "https://wa.me/923008629627", iconName: "MessageCircle" },
  { platform: "Facebook", url: "https://facebook.com/alrahmanconstruction", iconName: "Facebook" },
  { platform: "Instagram", url: "https://instagram.com/alrahmanconstruction", iconName: "Instagram" },
  { platform: "YouTube", url: "https://youtube.com/@alrahmanconstruction", iconName: "Youtube" },
  { platform: "LinkedIn", url: "https://linkedin.com/company/alrahmanconstruction", iconName: "Linkedin" },
  { platform: "Threads", url: "https://threads.net/@alrahmanconstruction", iconName: "AtSign" },
  { platform: "TikTok", url: "https://tiktok.com/@alrahmanconstruction", iconName: "Video" }
];

export const galleryCategories = [
  { id: "all", name: "All Work" },
  { id: "completed", name: "Completed Projects" },
  { id: "ongoing", name: "Ongoing Construction" },
  { id: "site", name: "Site Work & Engineering" },
  { id: "interior", name: "Interior & Finishing" },
  { id: "machinery", name: "Heavy Machinery & Fleet" },
  { id: "office", name: "Head Office & Team" }
];

export const galleryItems = [
  {
    id: "g-1",
    category: "completed",
    title: "Commercial Facade - Gold Pillars",
    url: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g-2",
    category: "ongoing",
    title: "Foundation Slab Casting",
    url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g-3",
    category: "site",
    title: "Civil Engineering Supervision",
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g-4",
    category: "interior",
    title: "Modern Hardwood & False Ceiling",
    url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g-5",
    category: "machinery",
    title: "Heavy Excavator Fleet",
    url: "https://images.unsplash.com/photo-1579762715118-a6f1d4b934f1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g-6",
    category: "office",
    title: "AL Rahman Executive Meeting Room",
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g-7",
    category: "completed",
    title: "Premium Residential Villa Frontage",
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g-8",
    category: "interior",
    title: "Luminous Kitchen Counter Design",
    url: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "g-9",
    category: "ongoing",
    title: "Steel Reinforcement Installation",
    url: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80"
  }
];
