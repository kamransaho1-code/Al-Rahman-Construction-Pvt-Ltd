/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Project, 
  ProjectType, 
  Inquiry, 
  TeamMember, 
  CompanySettings 
} from "../types";
import { 
  Plus, 
  Trash2, 
  CheckCircle, 
  Clock, 
  MessageCircle, 
  MapPin, 
  Sliders, 
  Briefcase, 
  UserPlus, 
  Settings, 
  DollarSign, 
  Eye, 
  PhoneCall,
  Save,
  Award
} from "lucide-react";

interface AdminDashboardProps {
  projects: Project[];
  inquiries: Inquiry[];
  teamMembers: TeamMember[];
  companySettings: CompanySettings;
  onAddProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onUpdateProjectProgress: (id: string, progress: number) => void;
  onUpdateInquiryStatus: (id: string, status: Inquiry["status"]) => void;
  onUpdateSettings: (settings: CompanySettings) => void;
  onAddTeamMember: (member: TeamMember) => void;
}

export default function AdminDashboard({
  projects,
  inquiries,
  teamMembers,
  companySettings,
  onAddProject,
  onDeleteProject,
  onUpdateProjectProgress,
  onUpdateInquiryStatus,
  onUpdateSettings,
  onAddTeamMember
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"projects" | "inquiries" | "team" | "settings">("projects");
  
  // Project creation state
  const [newProject, setNewProject] = useState({
    name: "",
    location: "",
    type: ProjectType.RESIDENTIAL,
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80",
    description: "",
    isOngoing: false,
    completionDate: new Date().toISOString().split("T")[0],
    progress: 10,
    expectedCompletion: "2027-12-31",
    clientName: "",
    rating: 5,
    feedback: ""
  });

  // Team creation state
  const [newMember, setNewMember] = useState({
    name: "",
    role: "",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80",
    whatsApp: "0300-0000000",
    bio: ""
  });

  // Local settings copy
  const [localSettings, setLocalSettings] = useState<CompanySettings>({ ...companySettings });

  // Handle Project Submit
  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.name || !newProject.location) {
      alert("Please provide at least a project name and location.");
      return;
    }

    const created: Project = {
      id: "comp-" + Date.now(),
      name: newProject.name,
      location: newProject.location,
      type: newProject.type,
      image: newProject.image,
      images: [newProject.image],
      description: newProject.description || "No description provided.",
      isOngoing: newProject.isOngoing,
      ...(newProject.isOngoing 
        ? { 
            progress: Number(newProject.progress), 
            expectedCompletion: newProject.expectedCompletion 
          }
        : { 
            completionDate: newProject.completionDate,
            clientFeedback: newProject.clientName ? {
              clientName: newProject.clientName,
              rating: newProject.rating,
              feedback: newProject.feedback || "Excellent quality."
            } : undefined
          }
      )
    };

    onAddProject(created);
    
    // Reset state
    setNewProject({
      name: "",
      location: "",
      type: ProjectType.RESIDENTIAL,
      image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80",
      description: "",
      isOngoing: false,
      completionDate: new Date().toISOString().split("T")[0],
      progress: 10,
      expectedCompletion: "2027-12-31",
      clientName: "",
      rating: 5,
      feedback: ""
    });
  };

  // Handle Team Submit
  const handleTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name || !newMember.role) {
      alert("Please provide member name and role.");
      return;
    }

    onAddTeamMember({
      id: "tm-" + Date.now(),
      name: newMember.name,
      role: newMember.role,
      image: newMember.image,
      whatsApp: newMember.whatsApp,
      bio: newMember.bio
    });

    setNewMember({
      name: "",
      role: "",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80",
      whatsApp: "0300-0000000",
      bio: ""
    });
  };

  // Save Settings
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(localSettings);
    alert("Company settings updated successfully!");
  };

  return (
    <div id="admin-root-section" className="bg-slate-50 min-h-screen text-slate-800 font-sans">
      {/* Header bar */}
      <div className="bg-slate-900 text-white px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-slate-900 text-xs font-bold px-2 py-0.5 rounded">ADMIN CONTROL PANEL</span>
            <span className="text-slate-400 text-xs">V1.4 Secured Client</span>
          </div>
          <h1 className="text-xl md:text-2xl font-bold font-heading text-amber-500 mt-1">
            AL Rahman Operations Console
          </h1>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 mt-3 md:mt-0 text-xs md:text-sm">
          <div className="bg-slate-800 px-3 py-1.5 rounded-md border border-slate-700">
            <span className="text-slate-400">Total Projects:</span> <strong className="text-white">{projects.length}</strong>
          </div>
          <div className="bg-amber-500/10 text-amber-400 px-3 py-1.5 rounded-md border border-amber-500/20">
            <span className="text-amber-500/80">Pending Inquiries:</span> <strong>{inquiries.filter(i => i.status === "Pending").length}</strong>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 mb-8 bg-white rounded-lg p-1 shadow-sm gap-1">
          <button
            onClick={() => setActiveTab("projects")}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-medium text-sm transition-all whitespace-nowrap ${
              activeTab === "projects" 
                ? "bg-slate-900 text-amber-500 shadow-sm" 
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Briefcase className="w-4.5 h-4.5" />
            Project Management ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab("inquiries")}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-medium text-sm transition-all whitespace-nowrap ${
              activeTab === "inquiries" 
                ? "bg-slate-900 text-amber-500 shadow-sm" 
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <MessageCircle className="w-4.5 h-4.5" />
            Client Inquiries ({inquiries.length})
            {inquiries.some(i => i.status === "Pending") && (
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("team")}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-medium text-sm transition-all whitespace-nowrap ${
              activeTab === "team" 
                ? "bg-slate-900 text-amber-500 shadow-sm" 
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <UserPlus className="w-4.5 h-4.5" />
            Manage Team ({teamMembers.length})
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`flex items-center gap-2 px-4 py-3 rounded-md font-medium text-sm transition-all whitespace-nowrap ${
              activeTab === "settings" 
                ? "bg-slate-900 text-amber-500 shadow-sm" 
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <Settings className="w-4.5 h-4.5" />
            Company details & Contacts
          </button>
        </div>

        {/* Tab Contents: PROJECTS */}
        {activeTab === "projects" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Form Column */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 lg:col-span-1 h-fit">
              <h2 className="text-xl font-bold text-slate-900 font-heading border-b pb-3 mb-5 flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-500" />
                Add New Project
              </h2>
              
              <form onSubmit={handleProjectSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Project Name *</label>
                  <input
                    type="text"
                    required
                    value={newProject.name}
                    onChange={e => setNewProject({ ...newProject, name: e.target.value })}
                    placeholder="e.g. Al Rahman Plaza West"
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Location Address *</label>
                  <input
                    type="text"
                    required
                    value={newProject.location}
                    onChange={e => setNewProject({ ...newProject, location: e.target.value })}
                    placeholder="e.g. Syphon Road, Mailsi"
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Project Type</label>
                    <select
                      value={newProject.type}
                      onChange={e => setNewProject({ ...newProject, type: e.target.value as ProjectType })}
                      className="w-full px-2 py-2 border border-slate-200 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white"
                    >
                      {Object.values(ProjectType).map(val => (
                        <option key={val} value={val}>{val}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Project Stage</label>
                    <select
                      value={newProject.isOngoing ? "true" : "false"}
                      onChange={e => setNewProject({ ...newProject, isOngoing: e.target.value === "true" })}
                      className="w-full px-2 py-2 border border-slate-200 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white"
                    >
                      <option value="false">Completed Project</option>
                      <option value="true">Ongoing Construction</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Demo Image URL</label>
                  <select
                    value={newProject.image}
                    onChange={e => setNewProject({...newProject, image: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-xs focus:outline-none bg-white"
                  >
                    <option value="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80">Commercial Building (Modern Heights)</option>
                    <option value="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80">Residential Custom Villa (Executive)</option>
                    <option value="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80">Modern duplex rowhouse</option>
                    <option value="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80">Engineering Site Work</option>
                    <option value="https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=800&q=80">Highrise Steel & glass structure</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Description</label>
                  <textarea
                    value={newProject.description}
                    onChange={e => setNewProject({ ...newProject, description: e.target.value })}
                    rows={2}
                    placeholder="Describe building structure, layout, custom finishes..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-700"
                  />
                </div>

                {/* Conditional Fields based on Stage */}
                {newProject.isOngoing ? (
                  <div className="bg-slate-50 p-4 rounded-md border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-widest block">Ongoing Project Parameters</span>
                    <div>
                      <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                        <span>Current Progress:</span>
                        <span className="font-bold text-amber-600">{newProject.progress}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={newProject.progress}
                        onChange={e => setNewProject({ ...newProject, progress: Number(e.target.value) })}
                        className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">Expected Completion Date</label>
                      <input
                        type="date"
                        value={newProject.expectedCompletion}
                        onChange={e => setNewProject({ ...newProject, expectedCompletion: e.target.value })}
                        className="w-full px-2 py-1 border border-slate-200 rounded text-xs"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-50 p-4 rounded-md border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-widest block font-heading">Completion Review (Optional)</span>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">Completion Date</label>
                        <input
                          type="date"
                          value={newProject.completionDate}
                          onChange={e => setNewProject({ ...newProject, completionDate: e.target.value })}
                          className="w-full px-2 py-1 border border-slate-200 rounded text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">Client Rating (1-5)</label>
                        <input
                          type="number"
                          min="1"
                          max="5"
                          value={newProject.rating}
                          onChange={e => setNewProject({ ...newProject, rating: Number(e.target.value) })}
                          className="w-full px-2 py-1 border border-slate-200 rounded text-xs font-bold text-amber-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">Owner / Purchaser Name</label>
                      <input
                        type="text"
                        value={newProject.clientName}
                        onChange={e => setNewProject({ ...newProject, clientName: e.target.value })}
                        placeholder="e.g. Mian Niaz Ahmad"
                        className="w-full px-2 py-1 border border-slate-200 rounded text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">Client Feedback Message</label>
                      <input
                        type="text"
                        value={newProject.feedback}
                        onChange={e => setNewProject({ ...newProject, feedback: e.target.value })}
                        placeholder="e.g. Outstanding craftsmanship..."
                        className="w-full px-2 py-1 border border-slate-200 rounded text-xs"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-slate-950 text-amber-400 hover:bg-slate-800 text-sm font-semibold py-2.5 px-4 rounded-md transition-all uppercase tracking-wider flex items-center justify-center gap-2 shadow"
                >
                  <Plus className="w-4 h-4" /> Save Project to List
                </button>
              </form>
            </div>

            {/* List Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 font-heading mb-4 border-b pb-2 flex items-center justify-between">
                  <span>Current Project Listing</span>
                  <span className="text-xs font-normal text-slate-500 font-sans">Delete or update progress in real-time</span>
                </h3>

                <div className="space-y-4">
                  {projects.map(proj => (
                    <div 
                      key={proj.id} 
                      className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-lg border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={proj.image} 
                          alt={proj.name} 
                          className="w-16 h-12 object-cover rounded-md border text-xs bg-slate-100" 
                          onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80'; }}
                        />
                        <div>
                          <div className="flex items-center gap-1.5 text-xs">
                            <span className="text-slate-500 font-mono text-[10px]/none">{proj.id}</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider ${
                              proj.isOngoing ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"
                            }`}>
                              {proj.isOngoing ? "ONGOING" : "COMPLETED"}
                            </span>
                            <span className="text-slate-400">|</span>
                            <span className="text-slate-600 font-medium">{proj.type}</span>
                          </div>
                          
                          <h4 className="text-sm font-bold text-slate-900 mt-1">{proj.name}</h4>
                          <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" /> {proj.location}
                          </span>
                        </div>
                      </div>

                      {/* Controls Area */}
                      <div className="flex items-center gap-4 w-full sm:w-auto justify-end border-t sm:border-0 pt-3 sm:pt-0">
                        {proj.isOngoing ? (
                          <div className="flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-200">
                            <Sliders className="w-4 h-4 text-slate-400" />
                            <div className="w-24">
                              <div className="flex justify-between text-[10px] text-slate-500 font-bold mb-0.5">
                                <span>Progress:</span>
                                <span>{proj.progress}%</span>
                              </div>
                              <input
                                type="range"
                                min="0"
                                max="100"
                                step="5"
                                value={proj.progress || 0}
                                onChange={e => onUpdateProjectProgress(proj.id, Number(e.target.value))}
                                className="w-full h-1 bg-slate-200 rounded-lg cursor-pointer accent-slate-900"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="text-right hidden sm:block">
                            {proj.clientFeedback ? (
                              <span className="text-xs text-amber-500 flex items-center gap-0.5 justify-end font-semibold">
                                <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> {proj.clientFeedback.rating}/5 Rating
                              </span>
                            ) : (
                              <span className="text-xs text-slate-400 italic">No feedback registered</span>
                            )}
                            <span className="text-[10px] text-slate-400 block mt-0.5">Finished: {proj.completionDate}</span>
                          </div>
                        )}

                        <button
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete project: "${proj.name}"? This is irreversible.`)) {
                              onDeleteProject(proj.id);
                            }
                          }}
                          className="bg-red-50 text-red-650 hover:bg-red-100 p-2 rounded border border-red-200 transition-all cursor-pointer"
                          title="Delete Project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Tab Contents: CLIENT INQUIRIES */}
        {activeTab === "inquiries" && (
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 font-heading border-b pb-3 mb-5 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-amber-500" />
                Submitted Customer Consultations & Inquiries
              </span>
              <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">
                Total: {inquiries.length} Inbound Cases
              </span>
            </h2>

            {inquiries.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <MessageCircle className="w-12 h-12 stroke-1 mx-auto mb-3" />
                <p className="font-medium text-sm">No inquiries have been received yet.</p>
                <p className="text-xs mt-1">Submit the contact/quotation calculation form on the main website to populate this.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                      <th className="py-3 px-4">Contact Info</th>
                      <th className="py-3 px-4">Request Specs</th>
                      <th className="py-3 px-4">Customer Message</th>
                      <th className="py-3 px-4 text-center">Status Badge</th>
                      <th className="py-3 px-4 text-right">Quick Contact / Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {inquiries.map(inq => (
                      <tr key={inq.id} className="hover:bg-slate-50 transition-all">
                        <td className="py-3.5 px-4 vertical-top">
                          <strong className="text-slate-900 block">{inq.fullName}</strong>
                          <span className="text-xs text-slate-500 block font-mono">{inq.phoneNumber}</span>
                          <span className="text-[10px] text-slate-400 block mt-1">{inq.date}</span>
                        </td>
                        <td className="py-3.5 px-4 vertical-top max-w-xs">
                          <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                            {inq.projectType}
                          </span>
                          <div className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-slate-400" /> {inq.location}
                          </div>
                          {inq.estimatedCost && (
                            <div className="mt-1.5 text-xs text-slate-900 font-bold bg-green-50 px-2 py-0.5 rounded border border-green-200 flex items-center gap-1 w-fit">
                              <DollarSign className="w-3.5 h-3.5 text-green-600" />
                              Est: Rs. {inq.estimatedCost.toLocaleString()}
                            </div>
                          )}
                          {inq.plotSize && (
                            <span className="text-[10px] font-medium text-slate-500 block mt-1">
                              Plot: {inq.plotSize} | Structure: {inq.structureType}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 vertical-top text-slate-600 text-xs max-w-sm whitespace-normal">
                          <p className="leading-relaxed font-sans">{inq.message || "Requesting quotation estimate."}</p>
                        </td>
                        <td className="py-3.5 px-4 vertical-top text-center">
                          <div className="flex flex-col items-center gap-1">
                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold tracking-wider ${
                              inq.status === "Pending" ? "bg-rose-100 text-rose-700 font-sans" :
                              inq.status === "In Contact" ? "bg-amber-100 text-amber-700" :
                              "bg-emerald-100 text-emerald-800"
                            }`}>
                              {inq.status.toUpperCase()}
                            </span>
                            <select
                              value={inq.status}
                              onChange={e => onUpdateInquiryStatus(inq.id, e.target.value as Inquiry["status"])}
                              className="text-[11px] bg-slate-50 border border-slate-200 rounded px-1 py-0.5 mt-1 cursor-pointer"
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Contact">In Contact</option>
                              <option value="Resolved">Resolved</option>
                            </select>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-right vertical-top">
                          <div className="flex justify-end gap-2">
                            {/* WhatsApp Direct button */}
                            <a
                              href={`https://wa.me/${inq.phoneNumber.replace(/[^0-9]/g, "")}?text=Hello%20${encodeURIComponent(inq.fullName)},%20this%20is%20AL%2520Rahman%2520Construction.`}
                              target="_blank"
                              rel="noreferrer"
                              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs px-2.5 py-1.5 rounded flex items-center gap-1 cursor-pointer transition-all shadow-sm"
                            >
                              <MessageCircle className="w-3.5 h-3.5 fill-white" />
                              WhatsApp Client
                            </a>
                            <a
                              href={`tel:${inq.phoneNumber}`}
                              className="bg-slate-800 hover:bg-slate-900 text-white px-2 py-1.5 rounded hover:text-amber-500 transition-all border border-slate-700"
                              title="Call Phone"
                            >
                              <PhoneCall className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab Contents: TEAM */}
        {activeTab === "team" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Column Join Form */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 h-fit lg:col-span-1">
              <h2 className="text-xl font-bold text-slate-900 font-heading border-b pb-3 mb-5 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-amber-500" />
                Add Team Member
              </h2>

              <form onSubmit={handleTeamSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newMember.name}
                    onChange={e => setNewMember({ ...newMember, name: e.target.value })}
                    placeholder="e.g. Engr. Ahmad Ali"
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Role / Designation *</label>
                  <input
                    type="text"
                    required
                    value={newMember.role}
                    onChange={e => setNewMember({ ...newMember, role: e.target.value })}
                    placeholder="e.g. Lead Project Manager"
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">WhatsApp Line Contact *</label>
                  <input
                    type="text"
                    required
                    value={newMember.whatsApp}
                    onChange={e => setNewMember({ ...newMember, whatsApp: e.target.value })}
                    placeholder="e.g. 0300-1234567"
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Demo Profile Photo</label>
                  <select
                    value={newMember.image}
                    onChange={e => setNewMember({ ...newMember, image: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded bg-white text-xs"
                  >
                    <option value="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80">Corporate Male Suit (Ahmad)</option>
                    <option value="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80">Casual blazer (Jahanzaib)</option>
                    <option value="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80">Male Casual smart (Engineer)</option>
                    <option value="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80">Corporate Female Specialist (Architect)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Short Biography Text</label>
                  <textarea
                    value={newMember.bio}
                    onChange={e => setNewMember({ ...newMember, bio: e.target.value })}
                    rows={3}
                    placeholder="Describe professional credentials or operational role..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-950 text-amber-400 hover:bg-slate-800 text-sm font-semibold py-2 px-4 rounded-md transition-all uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Save Team Member
                </button>
              </form>
            </div>

            {/* List Column */}
            <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 font-heading mb-4 border-b pb-2">Active Team Roster</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {teamMembers.map(tm => (
                  <div key={tm.id} className="p-4 rounded-lg border border-slate-100 bg-slate-50 flex gap-4">
                    <img 
                      src={tm.image} 
                      alt={tm.name} 
                      className="w-16 h-16 rounded-full object-cover border bg-slate-200 flex-shrink-0" 
                    />
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <strong className="text-sm text-slate-900">{tm.name}</strong>
                        {tm.isFounder && (
                          <span className="bg-amber-500 text-slate-950 text-[9px]/none font-extrabold px-1.5 py-0.5 rounded font-mono uppercase tracking-widest">
                            FOUNDER
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-amber-600 font-medium block">{tm.role}</span>
                      <span className="text-[11px] font-mono text-slate-500 block mt-1">WA: {tm.whatsApp}</span>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-3">{tm.bio || "No biography text provided."}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Contents: SETTINGS */}
        {activeTab === "settings" && (
          <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 max-w-3xl mx-auto">
            <h2 className="text-xl font-bold text-slate-900 font-heading border-b pb-3 mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-amber-500" />
              Corporate Contact Lines & Company Details
            </h2>

            <form onSubmit={handleSaveSettings} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Company Full Legal Title</label>
                  <input
                    type="text"
                    value={localSettings.name}
                    onChange={e => setLocalSettings({ ...localSettings, name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Office Contact Email</label>
                  <input
                    type="email"
                    value={localSettings.email || "info@alrahmanconstruction.com"}
                    onChange={e => setLocalSettings({ ...localSettings, email: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-slate-950"
                  />
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-4">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block font-heading border-b pb-1">
                  Executive Founder Direct Lines
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Founder & CEO Name</label>
                    <input
                      type="text"
                      value={localSettings.ceoName}
                      onChange={e => setLocalSettings({ ...localSettings, ceoName: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-sm mt-1 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider">CEO WhatsApp Phone (0300-...)</label>
                    <input
                      type="text"
                      value={localSettings.ceoWhatsapp}
                      onChange={e => setLocalSettings({ ...localSettings, ceoWhatsapp: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-sm mt-1 font-mono bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Co-Founder Name</label>
                    <input
                      type="text"
                      value={localSettings.coFounderName}
                      onChange={e => setLocalSettings({ ...localSettings, coFounderName: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-sm mt-1 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Co-Founder WhatsApp Phone (0300-...)</label>
                    <input
                      type="text"
                      value={localSettings.coFounderWhatsapp}
                      onChange={e => setLocalSettings({ ...localSettings, coFounderWhatsapp: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-sm mt-1 font-mono bg-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Head Office Postal Address</label>
                <input
                  type="text"
                  value={localSettings.address}
                  onChange={e => setLocalSettings({ ...localSettings, address: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-slate-950"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Corporate "About Us" History Text</label>
                <textarea
                  value={localSettings.aboutText}
                  onChange={e => setLocalSettings({ ...localSettings, aboutText: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm focus:ring-2 focus:ring-slate-950"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-2.5 rounded shadow cursor-pointer text-sm flex items-center gap-2"
                >
                  <Save className="w-4 h-4" /> Save Details
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
