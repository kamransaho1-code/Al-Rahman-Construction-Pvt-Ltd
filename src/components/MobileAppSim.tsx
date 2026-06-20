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
  CompanySettings,
  UserProfile,
  SocialLink
} from "../types";
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  Building, 
  Award, 
  Clock, 
  ArrowRight, 
  Heart, 
  Calculator, 
  Bell, 
  User, 
  Grid, 
  Image as ImageIcon, 
  Map as MapIcon, 
  Star, 
  X, 
  FileText, 
  Check,
  Compass,
  Signal,
  Wifi,
  Battery,
  Home,
  Sliders,
  ChevronRight,
  Send,
  Sparkles
} from "lucide-react";

interface MobileAppSimProps {
  projects: Project[];
  inquiries: Inquiry[];
  teamMembers: TeamMember[];
  companySettings: CompanySettings;
  user: UserProfile;
  socialLinks: SocialLink[];
  galleryItems: any[];
  galleryCategories: any[];
  onToggleFavorite: (id: string) => void;
  onSubmitInquiry: (inquiry: Inquiry) => void;
  onUpdateUser: (profile: Partial<UserProfile>) => void;
}

export default function MobileAppSim({
  projects,
  inquiries,
  teamMembers,
  companySettings,
  user,
  socialLinks,
  galleryItems,
  galleryCategories,
  onToggleFavorite,
  onSubmitInquiry,
  onUpdateUser
}: MobileAppSimProps) {
  
  // Navigation tabs on simulated Android App Bottom Bar
  const [activeAppTab, setActiveAppTab] = useState<"home" | "projects" | "calc" | "gallery" | "profile">("home");
  
  // Sub states inside simulated app
  const [projectTypeFilter, setProjectTypeFilter] = useState<"active_all" | "completed" | "ongoing">("active_all");
  const [gallerySubCat, setGallerySubCat] = useState("all");
  
  // Simulated push notifications logs
  const [isAppBellOpen, setIsAppBellOpen] = useState(false);
  const [appAlerts, setAppAlerts] = useState([
    { id: 1, text: "🚨 Mian Niaz Ahmad upgraded Model City Phase 2 status to 55% completed.", isRead: false },
    { id: 2, text: "📝 Ch. Jahanzaib requested review for Al Rahman Heights commercial floors.", isRead: true }
  ]);

  // Auth local inputs
  const [authName, setAuthName] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authOtp, setAuthOtp] = useState("");
  const [isOtpPending, setIsOtpPending] = useState(false);

  // Cost calculator params inside simulation
  const [calcArea, setCalcArea] = useState("5 Marla");
  const [calcFloors, setCalcFloors] = useState("Double Story");
  const [calcFinish, setCalcFinish] = useState("Full Finish");
  const [estimatedCostOut, setEstimatedCostOut] = useState<number | null>(null);

  // Civil inquiry form inside simulation
  const [appInqName, setAppInqName] = useState("");
  const [appInqPhone, setAppInqPhone] = useState("");
  const [appInqType, setAppInqType] = useState(ProjectType.RESIDENTIAL);
  const [appInqLoc, setAppInqLoc] = useState("");
  const [appInqMsg, setAppInqMsg] = useState("");

  const calculateAppCost = () => {
    let rate = calcFinish === "Grey Structure" ? 1600 : 3200;
    let sizeMultiplier = 1125;
    if (calcArea === "7 Marla") sizeMultiplier = 1575;
    if (calcArea === "10 Marla") sizeMultiplier = 2250;
    if (calcArea === "1 Kanal") sizeMultiplier = 4500;

    let total = sizeMultiplier * rate;
    if (calcFloors === "Double Story") total *= 1.8;
    setEstimatedCostOut(total);
  };

  const handleAppInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appInqName || !appInqPhone) {
      alert("Please fill in Name and Phone to register project mapping.");
      return;
    }

    const newInq: Inquiry = {
      id: "app-inq-" + Date.now(),
      fullName: appInqName,
      phoneNumber: appInqPhone,
      projectType: `Mobile: ${appInqType}`,
      location: appInqLoc || "Mailsi",
      message: appInqMsg || "Interested in structural pricing plans.",
      date: new Date().toLocaleDateString(),
      status: "Pending"
    };

    onSubmitInquiry(newInq);
    alert("Mobile App Inquiry registered perfectly! Re-routing you to CEO WhatsApp.");
    
    // Trigger direct Whatsapp template message
    const cellNum = "923008629627";
    const parsedText = `Hello AL Rahman Construction, I want to discuss a construction project. I am using your Mobile App. My Name is ${appInqName} from ${appInqLoc}. Please guide me.`;
    window.open(`https://wa.me/${cellNum}?text=${encodeURIComponent(parsedText)}`, "_blank");

    // Clean inputs
    setAppInqName("");
    setAppInqPhone("");
    setAppInqLoc("");
    setAppInqMsg("");
  };

  const handleAppLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authPhone.length < 10) {
      alert("Invalid Phone Number");
      return;
    }
    setIsOtpPending(true);
  };

  const handleAppOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (authOtp === "1234" || authOtp.length >= 4) {
      onUpdateUser({
        fullName: authName || "Mobile Client",
        phone: authPhone,
        isLoggedIn: true
      });
      setIsOtpPending(false);
      alert("Verified via WhatsApp API! Logged in successfully.");
    } else {
      alert("Incorrect simulated code. Enter '1234'.");
    }
  };

  return (
    <div id="wrapper-smartphone-frame" className="pb-12 pt-6 flex flex-col items-center justify-center bg-slate-900 px-4">
      
      {/* Smartphone Outer Shell Wrapper Frame */}
      <div className="relative mx-auto border-[12px] border-slate-950 rounded-[48px] bg-slate-900 w-full max-w-[400px] h-[780px] flex flex-col overflow-hidden shadow-2xl ring-4 ring-white/10 select-none device-shadow">
        
        {/* Dynamic Android Camera Notch Hole */}
        <div className="absolute top-0 inset-x-0 h-6 bg-slate-950 flex justify-center items-center z-50">
          <div className="w-16 h-3.5 bg-slate-900 rounded-b-xl border-x border-b border-black flex items-center justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-950"></span>
          </div>
        </div>

        {/* Custom Android Status Bar */}
        <div className="bg-slate-950 text-[10px] text-slate-300 px-6 pt-7 pb-1 flex justify-between items-center z-40 select-none font-sans">
          <span>10:23 AM</span>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            <Signal className="w-3 h-3 text-emerald-400" />
            <Wifi className="w-3 h-3 text-emerald-400" />
            <span className="text-[9px] font-bold text-emerald-400">4G LTE</span>
            <span className="text-[10px] text-slate-300">92%</span>
            <Battery className="w-3.5 h-3.5 text-slate-300" />
          </div>
        </div>

        {/* Custom Application AppBar */}
        <div className="bg-[#0b1b33] border-b border-white/5 py-3 px-4 flex justify-between items-center z-30">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-amber-500 rounded text-slate-950 flex items-center justify-center font-extrabold text-[11px] tracking-tight">
              AR
            </div>
            <div>
              <h1 className="text-[11px] font-extrabold text-amber-500 tracking-wider">AL RAHMAN MOBILE</h1>
              <span className="text-[8px] font-mono text-slate-400 block -mt-0.5">District Vehari Portal</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Bell notification indicator */}
            <div className="relative">
              <button 
                onClick={() => setIsAppBellOpen(!isAppBellOpen)} 
                className="p-1.5 hover:bg-slate-800 rounded bg-slate-950/40 border border-white/5 relative"
              >
                <Bell className="w-3.5 h-3.5 text-amber-500" />
                {appAlerts.some(a => !a.isRead) && (
                  <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                )}
              </button>

              {isAppBellOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-slate-950 rounded-lg p-3 z-50 border border-white/10 shadow-2xl text-xs">
                  <div className="flex justify-between items-center border-b border-white/10 pb-1 mb-2 text-slate-400 text-[10px]">
                    <strong>App Alerts</strong>
                    <button onClick={() => setAppAlerts(appAlerts.map(a => ({...a, isRead: true})))} className="text-amber-500">Clear</button>
                  </div>
                  <div className="space-y-2 max-h-24 overflow-y-auto pr-1">
                    {appAlerts.map(alert => (
                      <p key={alert.id} className={`text-[10px]/normal p-1 rounded ${alert.isRead ? 'text-slate-500 bg-slate-900/30' : 'text-slate-200 bg-slate-800'}`}>
                        {alert.text}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile quick tap icon button */}
            <button onClick={() => setActiveAppTab("profile")} className="p-1 border border-white/10 rounded-full text-slate-300">
              <User className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Application Scrollable Body Canvas */}
        <div className="flex-1 overflow-y-auto bg-slate-900 pb-8 text-slate-200">
          
          {/* TAB 1: HOME */}
          {activeAppTab === "home" && (
            <div className="space-y-4 fade-in">
              {/* Home Hero Slider Banner */}
              <div className="relative h-44 bg-slate-950">
                <img 
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=500&q=80" 
                  alt="Heights" 
                  className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-950/70 p-4 flex flex-col justify-end">
                  <span className="inline-block bg-amber-500 text-slate-900 font-extrabold text-[8px]/none px-1.5 py-0.5 rounded tracking-wide font-mono w-fit">
                    OFFICIAL APP CLIENT
                  </span>
                  <h3 className="text-sm font-bold font-heading text-white mt-1 leading-tight">Al Rahman Construction (Pvt) Ltd</h3>
                  <p className="text-[10px] text-amber-500 font-semibold italic mt-0.5">Building Trust, Delivering Excellence.</p>
                </div>
              </div>

              {/* Action buttons list */}
              <div className="px-3">
                <div className="grid grid-cols-4 gap-2 bg-slate-950 p-2.5 rounded-xl border border-white/5 text-center text-[10px] font-bold">
                  <a href="tel:03008629627" className="flex flex-col items-center gap-1 hover:text-amber-500">
                    <span className="p-2 bg-slate-900 rounded-lg text-amber-500 border border-white/5"><Phone className="w-4 h-4" /></span>
                    <span>Call CEO</span>
                  </a>
                  <a href="https://wa.me/923006995644" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 hover:text-emerald-400">
                    <span className="p-2 bg-slate-900 rounded-lg text-emerald-450 text-emerald-400 border border-white/5"><MessageCircle className="w-4 h-4 fill-emerald-400/25" /></span>
                    <span>WA CoFounder</span>
                  </a>
                  <button onClick={() => setActiveAppTab("calc")} className="flex flex-col items-center gap-1 hover:text-amber-400">
                    <span className="p-2 bg-slate-900 rounded-lg text-amber-500 border border-white/5"><Calculator className="w-4 h-4" /></span>
                    <span>Cost Calc</span>
                  </button>
                  <a href="https://www.google.com/maps/search/?api=1&query=AL+Rahman+Construction+Company+Model+City+Mailsi" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 hover:text-amber-500">
                    <span className="p-2 bg-slate-900 rounded-lg text-amber-500 border border-white/5"><MapPin className="w-4 h-4" /></span>
                    <span>Head Office</span>
                  </a>
                </div>
              </div>

              {/* About Snippet Card */}
              <div className="px-3">
                <div className="bg-[#0b1b33] p-4 rounded-xl border border-white/10 space-y-2">
                  <strong className="text-xs text-slate-100 font-heading block">Registered Profile Abstract</strong>
                  <p className="text-[10px]/relaxed text-slate-350 text-slate-350">
                    AL Rahman Construction (Private) Limited provides high-spec residential, commercial framing, and housing society road leveling infrastructure throughout District Vehari. Safe and licensed.
                  </p>
                  <a 
                    href="#learn-more" 
                    onClick={() => alert("AL Rahman is governed under director license 22910, incorporating structural insurance parameters on steel structures.")} 
                    className="text-[10px] text-amber-500 font-bold flex items-center gap-0.5 hover:underline"
                  >
                    Check regulatory info <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Leadership scroll list */}
              <div className="px-3 space-y-2">
                <strong className="text-xs text-slate-100 font-heading block">Executive Team Leaders</strong>
                <div className="space-y-2">
                  {teamMembers.map(tm => (
                    <div key={tm.id} className="bg-slate-950 p-3 rounded-xl border border-white/5 flex gap-3 items-center">
                      <img src={tm.image} alt={tm.name} className="w-10 h-10 rounded-full object-cover border" />
                      <div className="flex-1 min-w-0">
                        <strong className="text-[11px] text-slate-100 block truncate">{tm.name}</strong>
                        <span className="text-[9px] text-amber-500 block -mt-0.5">{tm.role}</span>
                        <span className="text-[9px] text-slate-500 block truncate">Whatsapp: {tm.whatsApp}</span>
                      </div>
                      <a 
                        href={`https://wa.me/92${tm.whatsApp.replace(/[^0-9]/g, "")}`}
                        target="_blank" 
                        rel="noreferrer" 
                        className="bg-emerald-500 hover:bg-emerald-600 text-white p-1 rounded-full text-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-white" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Inquiry Form Panel inside app */}
              <div className="px-3">
                <div className="bg-slate-950 p-4 rounded-xl border border-white/5 space-y-3">
                  <div className="flex items-center gap-1 border-b border-white/10 pb-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <strong className="text-xs text-slate-100 font-heading block">Direct App Inquiries</strong>
                  </div>

                  <form onSubmit={handleAppInquirySubmit} className="space-y-2.5">
                    <input 
                      type="text" 
                      required
                      placeholder="Your Full Name"
                      value={appInqName}
                      onChange={e => setAppInqName(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 text-[11px] p-2 rounded text-slate-200"
                    />
                    <input 
                      type="text" 
                      required
                      placeholder="WhatsApp Mobile"
                      value={appInqPhone}
                      onChange={e => setAppInqPhone(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 text-[11px] p-2 rounded font-mono text-slate-200"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={appInqType}
                        onChange={e => setAppInqType(e.target.value as ProjectType)}
                        className="w-full bg-slate-900 border border-white/10 text-[10px] p-1.5 rounded text-slate-250 bg-slate-900"
                      >
                        {Object.values(ProjectType).slice(0, 4).map(sub => (
                          <option key={sub} value={sub}>{sub}</option>
                        ))}
                      </select>
                      <input 
                        type="text" 
                        placeholder="Plot Location"
                        value={appInqLoc}
                        onChange={e => setAppInqLoc(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 text-[11px] p-2 rounded text-slate-200"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold py-2 rounded uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Send className="w-3 h-3 text-slate-950" /> Submit Application Handoff
                    </button>
                  </form>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeAppTab === "projects" && (
            <div className="px-3 space-y-4 pt-3 fade-in">
              <div className="flex justify-between items-center">
                <strong className="text-xs font-bold text-white uppercase tracking-wider">PROJECT MAPS LIST</strong>
                
                {/* Mode controls toggler */}
                <select 
                  value={projectTypeFilter} 
                  onChange={e => setProjectTypeFilter(e.target.value as any)}
                  className="bg-slate-950 border border-white/10 text-[9px] px-2 py-1 rounded text-amber-500 font-bold"
                >
                  <option value="active_all">All Stages</option>
                  <option value="completed">Completed only</option>
                  <option value="ongoing">Ongoing Works</option>
                </select>
              </div>

              {/* Projects visual feed lists */}
              <div className="space-y-3">
                {projects
                  .filter(proj => {
                    if (projectTypeFilter === "completed") return !proj.isOngoing;
                    if (projectTypeFilter === "ongoing") return proj.isOngoing;
                    return true;
                  })
                  .map(project => {
                    const hasSaved = user.favorites.includes(project.id);
                    return (
                      <div key={project.id} className="bg-slate-950 rounded-xl overflow-hidden border border-white/5 space-y-2">
                        <div className="relative h-32 bg-slate-900">
                          <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
                          <button 
                            onClick={() => onToggleFavorite(project.id)}
                            className="absolute top-2.5 right-2.5 p-1.5 bg-slate-950/80 rounded-full border border-white/10"
                          >
                            <Heart className={`w-3.5 h-3.5 ${hasSaved ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
                          </button>
                          <span className="absolute bottom-2 left-2 bg-slate-950/90 text-[8px] font-bold px-1.5 py-0.5 rounded text-amber-500 font-mono">
                            {project.isOngoing ? "ONGOING" : "COMPLETED"}
                          </span>
                        </div>

                        <div className="p-3 space-y-1">
                          <span className="text-[8px] text-slate-550 block font-mono text-slate-400">{project.type}</span>
                          <h4 className="text-[11px] font-bold text-white truncate">{project.name}</h4>
                          <span className="text-[9px] text-slate-500 flex items-center gap-0.5"><MapPin className="w-3 h-3 text-amber-500" /> {project.location}</span>
                          
                          {project.isOngoing ? (
                            <div className="pt-2">
                              <div className="flex justify-between items-center text-[8px] font-bold text-slate-400 mb-1">
                                <span>Site progress rating:</span>
                                <span>{project.progress}%</span>
                              </div>
                              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                                <div className="bg-amber-500 h-full" style={{ width: `${project.progress}%` }}></div>
                              </div>
                            </div>
                          ) : (
                            <div className="bg-slate-900 p-1.5 rounded mt-2 text-[9px] text-slate-350 italic">
                              Passed rigorous structural check & handed over.
                            </div>
                          )}

                          <a
                            href={`https://wa.me/923008629627?text=${encodeURIComponent(`Hello AL Rahman Construction Company, I am reviewing project "${project.name}" on your Mobile App. Please connect with details.`)}`}
                            target="_blank" 
                            rel="noreferrer"
                            className="w-full bg-slate-900 text-center font-bold text-[10px] py-1 text-slate-300 hover:text-amber-500 border border-white/5 rounded block mt-2"
                          >
                            Inquire via WhatsApp
                          </a>
                        </div>
                      </div>
                    );
                  })}
              </div>

            </div>
          )}

          {/* TAB 3: COST ESTIMATE CALCULATOR */}
          {activeAppTab === "calc" && (
            <div className="px-3 space-y-4 pt-3 fade-in">
              <div className="bg-slate-950 p-4 rounded-xl border border-white/15 space-y-3">
                <div className="text-center pb-2 border-b border-white/5">
                  <strong className="text-xs text-white font-heading font-bold block">Mobile Estimator Module</strong>
                  <span className="text-[9px] text-slate-500">Computes concrete, bricks & paint margins in Mailsi</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-400 mb-1">Society Plot Area</label>
                    <select 
                      value={calcArea} 
                      onChange={e => setCalcArea(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded text-xs p-1.5 text-slate-200 outline-none"
                    >
                      <option value="5 Marla">5 Marla</option>
                      <option value="7 Marla">7 Marla</option>
                      <option value="10 Marla">10 Marla</option>
                      <option value="1 Kanal">1 Kanal (Elite)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-400 mb-1">Floors</label>
                    <select 
                      value={calcFloors} 
                      onChange={e => setCalcFloors(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded text-xs p-1.5 text-slate-200 outline-none"
                    >
                      <option value="Single Story">Single Story</option>
                      <option value="Double Story">Double Story</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase font-bold text-slate-400 mb-1">Standard Option</label>
                    <select 
                      value={calcFinish} 
                      onChange={e => setCalcFinish(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded text-xs p-1.5 text-slate-200 outline-none animate-pulse"
                    >
                      <option value="Grey Structure">Grey structure skeleton only</option>
                      <option value="Full Finish">Turnkey modern Luxury finished key</option>
                    </select>
                  </div>

                  <button 
                    onClick={calculateAppCost}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold py-2 rounded uppercase tracking-wider cursor-pointer"
                  >
                    🛠 Compute Estimates
                  </button>

                  {estimatedCostOut !== null && (
                    <div className="bg-slate-900 p-3 rounded-lg border border-amber-500/20 text-center">
                      <span className="text-[8px] text-slate-400 uppercase font-bold tracking-wider">Midpoint pricing index range:</span>
                      <strong className="text-sm text-amber-500 font-heading block mt-0.5">
                        Rs. {(estimatedCostOut * 0.95).toLocaleString(undefined, {maximumFractionDigits:0})} - Rs. {(estimatedCostOut * 1.05).toLocaleString(undefined, {maximumFractionDigits:0})}
                      </strong>
                      <span className="text-[8px] text-slate-500 block">Pricing accounts for local Vehari cement/sand freight costs.</span>
                    </div>
                  )}

                  <button 
                    onClick={() => {
                      if (estimatedCostOut === null) {
                        alert("Compute estimate cost range first.");
                        return;
                      }
                      const estText = `Hello AL Rahman Construction Company, I want to discuss a construction project. I computed an estimate of Rs. ${estimatedCostOut.toLocaleString()} on your Mobile App for a ${calcFloors} ${calcArea} layout. Please guide me.`;
                      window.open(`https://wa.me/923008629627?text=${encodeURIComponent(estText)}`, "_blank");
                    }}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-emerald-450 border border-white/15 rounded text-[10px]/none py-2 text-center flex items-center justify-center gap-1 tracking-wider uppercase font-bold cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" /> Share on CEO WhatsApp
                  </button>

                </div>
              </div>
            </div>
          )}

          {/* TAB 4: GALLERY */}
          {activeAppTab === "gallery" && (
            <div className="px-3 space-y-4 pt-3 fade-in">
              <strong className="text-xs font-bold text-white uppercase tracking-wider block">Field Site Gallery</strong>
              
              <div className="flex gap-1.5 overflow-x-auto pb-1 text-[9px] font-bold">
                {galleryCategories.map(cat => (
                  <button 
                    key={cat.id} 
                    onClick={() => setGallerySubCat(cat.id)}
                    className={`px-2 py-1 rounded whitespace-nowrap border ${gallerySubCat === cat.id ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-slate-950 border-white/10'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {galleryItems
                  .filter(item => gallerySubCat === "all" ? true : item.category === gallerySubCat)
                  .map(item => (
                    <div key={item.id} className="relative aspect-video rounded overflow-hidden border border-white/5 bg-slate-950">
                      <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                      <div className="absolute bottom-1 inset-x-1 bg-slate-900/80 px-1 py-0.5 rounded text-[8px] truncate">
                        {item.title}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* TAB 5: PROFILE PANEL */}
          {activeAppTab === "profile" && (
            <div className="px-3 pt-3 space-y-4 fade-in">
              
              {user.isLoggedIn ? (
                <div className="space-y-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-white/5 text-center">
                    <div className="w-12 h-12 bg-amber-500 rounded-full text-slate-950 mx-auto flex items-center justify-center font-bold text-lg mb-2">
                      {user.fullName.charAt(0)}
                    </div>
                    <strong className="text-xs text-white block">{user.fullName}</strong>
                    <span className="text-[10px] text-slate-400 block font-mono">WhatsApp Verfied: {user.phone}</span>
                  </div>

                  {/* Favorites section inside simulated app */}
                  <div className="bg-slate-950 p-3 rounded-xl border border-white/5 space-y-2">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Favorited Projects</span>
                    {user.favorites.length === 0 ? (
                      <span className="text-[9px] text-slate-500 italic block py-2 text-center text-slate-400">Heart a project to save it here.</span>
                    ) : (
                      <div className="space-y-1 text-[10px]">
                        {user.favorites.map(favId => {
                          const fProj = projects.find(p => p.id === favId);
                          if (!fProj) return null;
                          return (
                            <div key={favId} className="flex justify-between items-center bg-slate-900 p-1.5 rounded">
                              <span className="truncate max-w-[180px]">{fProj.name}</span>
                              <button onClick={() => onToggleFavorite(favId)} className="text-red-400 hover:underline text-[9px]">Remove</button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={() => onUpdateUser({ isLoggedIn: false, fullName: "", phone: "", favorites: [] })}
                    className="w-full bg-[#1c1212] hover:bg-rose-950 text-rose-500 border border-rose-550 border-rose-950/40 font-bold text-xs py-2 rounded cursor-pointer"
                  >
                    Logout from App
                  </button>
                </div>
              ) : (
                <div className="bg-slate-950 p-4 rounded-xl border border-white/5 space-y-3">
                  <div className="text-center pb-2 border-b border-white/5">
                    <strong className="text-xs text-white font-bold block">Verifiable WhatsApp Signin</strong>
                    <p className="text-[9px] text-slate-450 mt-0.5 max-w-xs mx-auto">Requires secure WhatsApp verification matching Pakistan cellular bands</p>
                  </div>

                  {!isOtpPending ? (
                    <form onSubmit={handleAppLogin} className="space-y-3">
                      <div>
                        <label className="block text-[9px] font-semibold text-slate-400 mb-1">Enter name</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="e.g. Sardar Ahmad"
                          value={authName}
                          onChange={e => setAuthName(e.target.value)}
                          className="w-full bg-slate-900 border border-white/10 text-xs p-2 rounded" 
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] font-semibold text-slate-400 mb-1">WhatsApp phone number</label>
                        <input 
                          type="tel" 
                          required 
                          placeholder="e.g. 03001234567"
                          value={authPhone}
                          onChange={e => setAuthPhone(e.target.value)}
                          className="w-full bg-slate-900 border border-white/10 text-xs p-2 rounded font-mono" 
                        />
                      </div>
                      <button 
                        type="submit" 
                        className="w-full bg-amber-500 text-slate-950 text-xs font-bold py-2 rounded block text-center uppercase tracking-wider"
                      >
                        Submit Cellular Number
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleAppOtpVerify} className="space-y-3">
                      <div className="bg-slate-900 p-2 text-center rounded border border-white/5">
                        <span className="text-[10px] text-emerald-400 font-bold block">OTP Broadcasted!</span>
                        <p className="text-[9px] text-slate-500 mt-0.5">Your test login token is <strong className="text-white">1234</strong></p>
                      </div>
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 mb-1">Input Verification Code</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="Enter One-Time Pin"
                          value={authOtp}
                          onChange={e => setAuthOtp(e.target.value)}
                          className="w-full bg-slate-950 border border-amber-500/30 text-xs p-2 rounded text-center tracking-widest font-mono font-bold text-amber-500" 
                        />
                      </div>
                      <button 
                        type="submit" 
                        className="w-full bg-emerald-500 text-white text-xs font-bold py-2 rounded uppercase tracking-wider cursor-pointer"
                      >
                        Verify OTP Token
                      </button>
                    </form>
                  )}
                </div>
              )}

            </div>
          )}

        </div>

        {/* BOTTOM SIMULATED NAVIGATION BAR FOR NATIVE APP SYSTEM */}
        <div className="bg-[#0b132b] h-16 border-t border-white/10 flex justify-around items-center px-2 z-40 relative">
          
          <button 
            onClick={() => setActiveAppTab("home")} 
            className={`flex flex-col items-center gap-1 text-[10px] font-bold transition-all ${
              activeAppTab === "home" ? "text-amber-500 scale-102" : "text-slate-400"
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>

          <button 
            onClick={() => setActiveAppTab("projects")} 
            className={`flex flex-col items-center gap-1 text-[10px] font-bold transition-all ${
              activeAppTab === "projects" ? "text-amber-500 scale-102" : "text-slate-400"
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Projects</span>
          </button>

          <button 
            onClick={() => setActiveAppTab("calc")} 
            className={`flex flex-col items-center gap-1 text-[10px] font-bold transition-all ${
              activeAppTab === "calc" ? "text-amber-500 scale-102" : "text-slate-400"
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>Estimate</span>
          </button>

          <button 
            onClick={() => setActiveAppTab("gallery")} 
            className={`flex flex-col items-center gap-1 text-[10px] font-bold transition-all ${
              activeAppTab === "gallery" ? "text-amber-500 scale-102" : "text-slate-400"
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Gallery</span>
          </button>

          <button 
            onClick={() => setActiveAppTab("profile")} 
            className={`flex flex-col items-center gap-1 text-[10px] font-bold transition-all ${
              activeAppTab === "profile" ? "text-amber-500 scale-102" : "text-slate-400"
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile</span>
          </button>

        </div>

        {/* Android bottom nav pill line visual decorator */}
        <div className="absolute bottom-1 inset-x-0 h-1 flex justify-center z-50">
          <div className="w-24 h-1 bg-slate-400 rounded-full"></div>
        </div>

      </div>

      <div className="text-center mt-3 text-slate-400 text-xs sm:text-sm">
        <p className="font-sans">🔍 Touch buttons, navigate tabs, and fill forms inside the simulated Android phone above.</p>
        <p className="text-[11px] text-slate-500 mt-1">Data matches the Desktop version dynamically!</p>
      </div>

    </div>
  );
}
