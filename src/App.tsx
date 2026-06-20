/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Project, 
  Inquiry, 
  TeamMember, 
  CompanySettings, 
  UserProfile 
} from "./types";
import { 
  initialCompanySettings, 
  initialProjects, 
  initialTeamMembers,
  galleryItems,
  galleryCategories
} from "./data";
import { initialSocialLinks } from "./data";
import DesktopWebsite from "./components/DesktopWebsite";
import MobileAppSim from "./components/MobileAppSim";
import AdminDashboard from "./components/AdminDashboard";
import { 
  Laptop, 
  Smartphone, 
  ShieldAlert, 
  User as UserIcon,
  HardHat,
  Database,
  Building,
  RefreshCw,
  Home
} from "lucide-react";

export default function App() {
  
  // Layout views & role models
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");
  const [roleMode, setRoleMode] = useState<"user" | "admin">("user");

  // Core Synchronized Storage States
  const [projects, setProjects] = useState<Project[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [companySettings, setCompanySettings] = useState<CompanySettings>(initialCompanySettings);
  const [user, setUser] = useState<UserProfile>({
    fullName: "",
    phone: "",
    avatar: "",
    isLoggedIn: false,
    favorites: []
  });

  // Load from LocalStorage or seed defaults on startup
  useEffect(() => {
    // 1. Projects
    const storedProjects = localStorage.getItem("alrahman_projects_v2");
    if (storedProjects) {
      try {
        setProjects(JSON.parse(storedProjects));
      } catch (e) {
        setProjects(initialProjects);
      }
    } else {
      setProjects(initialProjects);
    }

    // 2. Inquiries
    const storedInquiries = localStorage.getItem("alrahman_inquiries_v2");
    if (storedInquiries) {
      try {
        setInquiries(JSON.parse(storedInquiries));
      } catch (e) {
        setInquiries(getSeedInquiries());
      }
    } else {
      setInquiries(getSeedInquiries());
    }

    // 3. Team
    const storedTeam = localStorage.getItem("alrahman_team_v2");
    if (storedTeam) {
      try {
        setTeamMembers(JSON.parse(storedTeam));
      } catch (e) {
        setTeamMembers(initialTeamMembers);
      }
    } else {
      setTeamMembers(initialTeamMembers);
    }

    // 4. Company Settings
    const storedSettings = localStorage.getItem("alrahman_settings_v2");
    if (storedSettings) {
      try {
        setCompanySettings(JSON.parse(storedSettings));
      } catch (e) {
        setCompanySettings(initialCompanySettings);
      }
    } else {
      setCompanySettings(initialCompanySettings);
    }

    // 5. User Profile
    const storedUser = localStorage.getItem("alrahman_user_v2");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        // use default state
      }
    }
  }, []);

  // Save to LocalStorage helpers on state modifications
  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem("alrahman_projects_v2", JSON.stringify(updatedProjects));
  };

  const saveInquiries = (updatedInquiries: Inquiry[]) => {
    setInquiries(updatedInquiries);
    localStorage.setItem("alrahman_inquiries_v2", JSON.stringify(updatedInquiries));
  };

  const saveTeam = (updatedTeam: TeamMember[]) => {
    setTeamMembers(updatedTeam);
    localStorage.setItem("alrahman_team_v2", JSON.stringify(updatedTeam));
  };

  const saveSettings = (updatedSettings: CompanySettings) => {
    setCompanySettings(updatedSettings);
    localStorage.setItem("alrahman_settings_v2", JSON.stringify(updatedSettings));
  };

  const saveUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    localStorage.setItem("alrahman_user_v2", JSON.stringify(updatedUser));
  };

  // Seed inquiries helper to make admin dashboard looks active initially
  function getSeedInquiries(): Inquiry[] {
    return [
      {
        id: "inq-seed-1",
        fullName: "Sardar Abdul Majid",
        phoneNumber: "0300-7629555",
        projectType: "Residential Construction",
        location: "Block A, Model City, Mailsi",
        message: "Need quote for excavation & grey structure of a 10-Marla Double Story Villa. Already have architectural layouts.",
        date: "2026-06-18",
        status: "In Contact"
      },
      {
        id: "inq-seed-2",
        fullName: "Mian Sajid Rasool",
        phoneNumber: "0306-6992110",
        projectType: "Commercial Construction",
        location: "Syphon Road, Mailsi",
        message: "Requesting free operational meeting layout of structural maps. Want to establish shopping showrooms on 1-Kanal lot.",
        date: "2026-06-19",
        status: "Pending"
      }
    ];
  }

  // State Handler Toggles & Actions
  const handleAddProject = (newProj: Project) => {
    saveProjects([newProj, ...projects]);
  };

  const handleDeleteProject = (projId: string) => {
    saveProjects(projects.filter(p => p.id !== projId));
  };

  const handleUpdateProjectProgress = (id: string, progress: number) => {
    saveProjects(projects.map(p => p.id === id ? { ...p, progress } : p));
  };

  const handleUpdateInquiryStatus = (id: string, status: Inquiry["status"]) => {
    saveInquiries(inquiries.map(inq => inq.id === id ? { ...inq, status } : inq));
  };

  const handleAddTeamMember = (member: TeamMember) => {
    saveTeam([...teamMembers, member]);
  };

  const handleToggleFavorite = (projId: string) => {
    let list = [...user.favorites];
    if (list.includes(projId)) {
      list = list.filter(id => id !== projId);
    } else {
      list.push(projId);
    }
    saveUser({ ...user, favorites: list });
  };

  const handleRegisterInquiry = (inq: Inquiry) => {
    saveInquiries([inq, ...inquiries]);
  };

  const handleUpdateUser = (profileData: Partial<UserProfile>) => {
    const nextUser = { ...user, ...profileData };
    saveUser(nextUser);
  };

  const resetAllDataToDefault = () => {
    if (confirm("Reset application databases? This replaces any added custom projects or client inquiries back to structural seed defaults.")) {
      localStorage.clear();
      setProjects(initialProjects);
      setInquiries(getSeedInquiries());
      setTeamMembers(initialTeamMembers);
      setCompanySettings(initialCompanySettings);
      setUser({
        fullName: "",
        phone: "",
        avatar: "",
        isLoggedIn: false,
        favorites: []
      });
      alert("Databases cleared successfully! Re-rendered original seeds.");
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans flex flex-col">
      
      {/* Top Shell Control Dashboard (Visible for both developer and tester clients) */}
      <div className="bg-slate-900 border-b border-white/10 px-4 py-3 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo brand info */}
          <div className="flex items-center gap-2.5">
            <div className="bg-amber-500 text-slate-950 p-1 rounded-md">
              <HardHat className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-xs text-white tracking-wide font-heading">AL Rahman Workspace Simulator</strong>
                <span className="bg-white/10 text-slate-350 text-[10px] px-1.5 py-0.5 rounded font-mono">PEC V2.8</span>
              </div>
              <p className="text-[10px] text-slate-400">Toggle views and profiles synchronously to debug the applet live</p>
            </div>
          </div>

          {/* Interactive controls switches */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* 1. Layout switch toggle */}
            <div className="bg-slate-950 p-1 rounded-lg border border-white/5 flex items-center text-xs">
              <button
                onClick={() => setViewMode("desktop")}
                className={`px-3 py-1 rounded font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  viewMode === "desktop" ? "bg-amber-500 text-slate-950 font-extrabold" : "text-slate-400 hover:text-white"
                }`}
                title="Direct Web View layout on desktop/laptop grids"
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Web Browser</span>
              </button>
              <button
                onClick={() => setViewMode("mobile")}
                className={`px-3 py-1 rounded font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  viewMode === "mobile" ? "bg-amber-500 text-slate-950 font-extrabold" : "text-slate-400 hover:text-white"
                }`}
                title="Android Mobile viewport touchscreen simulator"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Android App Layout</span>
              </button>
            </div>

            {/* 2. Role switch toggle */}
            <div className="bg-slate-950 p-1 rounded-lg border border-white/5 flex items-center text-xs">
              <button
                onClick={() => setRoleMode("user")}
                className={`px-3 py-1 rounded font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  roleMode === "user" ? "bg-amber-500 text-slate-950 font-extrabold" : "text-slate-400 hover:text-white"
                }`}
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Customer View</span>
              </button>
              <button
                onClick={() => setRoleMode("admin")}
                className={`px-3 py-1 rounded font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  roleMode === "admin" ? "bg-amber-500 text-slate-950 font-extrabold pb-1 sm:pb-1" : "text-slate-400 hover:text-white"
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                <span>Admin Dashboard</span>
              </button>
            </div>

            {/* 3. Dev tools reset database */}
            <button
              onClick={resetAllDataToDefault}
              className="p-1.5 bg-slate-950 hover:bg-slate-800 text-slate-405 text-slate-400 rounded-md border border-white/5 transition-all text-xs"
              title="Reset databases to original defaults fields"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>

      {/* Main Canvas rendering frame */}
      <div className="flex-1 flex flex-col">
        
        {roleMode === "admin" ? (
          
          /* VIEWPORTS COAXIAL RENDER: ADMIN MODE */
          <div className="flex-1 fade-in">
            <AdminDashboard
              projects={projects}
              inquiries={inquiries}
              teamMembers={teamMembers}
              companySettings={companySettings}
              onAddProject={handleAddProject}
              onDeleteProject={handleDeleteProject}
              onUpdateProjectProgress={handleUpdateProjectProgress}
              onUpdateInquiryStatus={handleUpdateInquiryStatus}
              onUpdateSettings={saveSettings}
              onAddTeamMember={handleAddTeamMember}
            />
          </div>

        ) : (
          
          /* VIEWPORTS COAXIAL RENDER: CLIENT VIEW (Desktop vs Simulated Android Smartphone) */
          <div className="flex-1">
            {viewMode === "desktop" ? (
              <div className="fade-in">
                <DesktopWebsite
                  projects={projects}
                  inquiries={inquiries}
                  teamMembers={teamMembers}
                  companySettings={companySettings}
                  user={user}
                  socialLinks={initialSocialLinks}
                  galleryItems={galleryItems}
                  galleryCategories={galleryCategories}
                  onToggleFavorite={handleToggleFavorite}
                  onSubmitInquiry={handleRegisterInquiry}
                  onUpdateUser={handleUpdateUser}
                />
              </div>
            ) : (
              <div className="py-8 bg-slate-950 flex-1 flex items-center justify-center fade-in">
                <MobileAppSim
                  projects={projects}
                  inquiries={inquiries}
                  teamMembers={teamMembers}
                  companySettings={companySettings}
                  user={user}
                  socialLinks={initialSocialLinks}
                  galleryItems={galleryItems}
                  galleryCategories={galleryCategories}
                  onToggleFavorite={handleToggleFavorite}
                  onSubmitInquiry={handleRegisterInquiry}
                  onUpdateUser={handleUpdateUser}
                />
              </div>
            )}
          </div>

        )}

      </div>

    </div>
  );
}
