/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ProjectType {
  RESIDENTIAL = "Residential Construction",
  COMMERCIAL = "Commercial Construction",
  DEVELOPMENT = "Housing Society Development",
  RENOVATION = "Renovation & Remodeling",
  GREY_STRUCTURE = "Grey Structure Construction",
  FINISHING = "Finishing Work",
  ARCHITECTURAL = "Architectural Planning",
  INTERIOR = "Interior Design"
}

export interface Project {
  id: string;
  name: string;
  location: string;
  type: ProjectType;
  image: string;
  images: string[]; // gallery images
  description: string;
  isOngoing: boolean;
  
  // Completed project fields
  completionDate?: string;
  clientFeedback?: {
    clientName: string;
    rating: number;
    feedback: string;
  };

  // Ongoing project fields
  progress?: number; // 0 to 100
  expectedCompletion?: string;
}

export interface Inquiry {
  id: string;
  fullName: string;
  phoneNumber: string;
  projectType: string;
  location: string;
  message: string;
  date: string;
  status: "Pending" | "In Contact" | "Resolved";
  estimatedCost?: number;
  plotSize?: string;
  structureType?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  whatsApp: string;
  bio: string;
  isFounder?: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  iconName: string;
}

export interface UserProfile {
  fullName: string;
  phone: string;
  avatar: string;
  isLoggedIn: boolean;
  favorites: string[]; // Project IDs
}

export interface CompanySettings {
  name: string;
  ceoName: string;
  ceoWhatsapp: string;
  coFounderName: string;
  coFounderWhatsapp: string;
  address: string;
  email: string;
  aboutText: string;
}
