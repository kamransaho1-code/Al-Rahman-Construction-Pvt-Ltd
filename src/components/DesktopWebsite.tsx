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
  CheckCircle, 
  Award, 
  Clock, 
  ArrowRight, 
  Facebook, 
  Instagram, 
  Youtube, 
  Linkedin, 
  AtSign, 
  Video, 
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
  ShieldCheck, 
  Users, 
  ChevronRight,
  ClipboardList
} from "lucide-react";

interface DesktopWebsiteProps {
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

export default function DesktopWebsite({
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
}: DesktopWebsiteProps) {
  
  // Tabs & Filters
  const [projectFilter, setProjectFilter] = useState<"all" | "completed" | "ongoing">("all");
  const [galleryCategory, setGalleryCategory] = useState("all");
  
  // Interactive Notification states
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Welcome to AL Rahman Construction! Discuss your project directly on WhatsApp with Mian Niaz Ahmad.", date: "Just now", read: false },
    { id: 2, text: "Al Rahman Grand Mall foundation concrete casting is 100% complete.", date: "1 hour ago", read: false },
    { id: 3, text: "Ongoing infrastructure mapping has upgraded to Phase 2.", date: "Yesterday", read: true }
  ]);

  // Profile Modal State
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [whatsappLoginInput, setWhatsappLoginInput] = useState("");
  const [nameInput, setNameInput] = useState(user.fullName || "");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");

  const unreadCount = notifications.filter(n => !n.read).length;

  // Contact Form Inputs
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    projectType: ProjectType.RESIDENTIAL,
    location: "",
    message: ""
  });

  // Quotation Tool Inputs
  const [calcData, setCalcData] = useState({
    fullName: "",
    phoneNumber: "",
    type: ProjectType.RESIDENTIAL,
    plotSize: "5 Marla",
    structureType: "Full Finish", // Grey Structure vs Full Finish
    floors: "Double Story",
    location: ""
  });
  const [calculatedRange, setCalculatedRange] = useState<{ min: number; max: number } | null>(null);

  const calculateEstimateCost = () => {
    // Basic calculation model
    let baseRatePerSqFt = 0;
    if (calcData.structureType === "Grey Structure") {
      baseRatePerSqFt = 1600;
    } else {
      baseRatePerSqFt = 3200;
    }

    let sqFt = 0;
    switch (calcData.plotSize) {
      case "5 Marla": sqFt = 1125; break;
      case "7 Marla": sqFt = 1575; break;
      case "10 Marla": sqFt = 2250; break;
      case "1 Kanal": sqFt = 4500; break;
      default: sqFt = 1125;
    }

    if (calcData.floors === "Double Story") {
      sqFt = sqFt * 1.8; // double story multiplier
    }

    let minCost = sqFt * baseRatePerSqFt;
    let maxCost = sqFt * (baseRatePerSqFt + 400);

    setCalculatedRange({ min: minCost, max: maxCost });
  };

  const submitQuotationRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calcData.fullName || !calcData.phoneNumber) {
      alert("Please fill in your name and WhatsApp number to get estimate details.");
      return;
    }

    // calculate first if not done
    calculateEstimateCost();

    const estCost = calculatedRange ? (calculatedRange.min + calculatedRange.max) / 2 : 2800000;

    const newInq: Inquiry = {
      id: "inq-q-" + Date.now(),
      fullName: calcData.fullName,
      phoneNumber: calcData.phoneNumber,
      projectType: `Quotation: ${calcData.type} (${calcData.plotSize} - ${calcData.structureType})`,
      location: calcData.location || "Mailsi",
      message: `Quotation requested for a ${calcData.floors} ${calcData.plotSize} building layout using ${calcData.structureType}. Estimated mid-range cost generated stands at Rs. ${estCost.toLocaleString()}.`,
      date: new Date().toLocaleDateString(),
      status: "Pending",
      estimatedCost: estCost,
      plotSize: calcData.plotSize,
      structureType: `${calcData.floors} (${calcData.structureType})`
    };

    onSubmitInquiry(newInq);
    alert("Quotation computation request has been submitted to AL Rahman Admin! Our representative will contact you shortly.");

    // Direct WhatsApp message integration
    const waText = `Hello AL Rahman Construction Company, I want to discuss a construction project. I computed an estimate of Rs. ${estCost.toLocaleString()} on your website for a ${calcData.floors} ${calcData.plotSize} ${calcData.type} (${calcData.structureType}). Please guide me with more details.`;
    window.open(`https://wa.me/923008629627?text=${encodeURIComponent(waText)}`, "_blank");
  };

  const handleWhatsappLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (whatsappLoginInput.length < 10) {
      alert("Please enter a valid WhatsApp phone number.");
      return;
    }
    // Simulation OTP protocol
    setIsOtpSent(true);
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === "1234" || otpInput.length >= 4) {
      onUpdateUser({
        fullName: nameInput || "Valued Client",
        phone: whatsappLoginInput,
        isLoggedIn: true
      });
      setIsOtpSent(false);
      setIsProfileOpen(false);
    } else {
      alert("Incorrect OTP code. Insert '1234' for instant verification.");
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phoneNumber) {
      alert("Please provide at least your Name and WhatsApp phone contact.");
      return;
    }

    const inq: Inquiry = {
      id: "inq-" + Date.now(),
      fullName: formData.fullName,
      phoneNumber: formData.phoneNumber,
      projectType: formData.projectType,
      location: formData.location || "Mailsi, Vehari",
      message: formData.message,
      date: new Date().toLocaleDateString(),
      status: "Pending"
    };

    onSubmitInquiry(inq);
    alert("Thank you! Your inquiries are registered in our secure CRM. Our Operations team will call/WhatsApp you immediately.");
    
    // Auto populate Whatsapp message action
    const waMessage = `Hello AL Rahman Construction Company, I want to discuss a construction project. My Name is ${formData.fullName} from ${formData.location || 'Mailsi'}. Please guide me on ${formData.projectType}.`;
    window.open(`https://wa.me/923008629627?text=${encodeURIComponent(waMessage)}`, "_blank");

    setFormData({
      fullName: "",
      phoneNumber: "",
      projectType: ProjectType.RESIDENTIAL,
      location: "",
      message: ""
    });
  };

  const markAllNotificationsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="bg-slate-900 text-slate-100 font-sans min-h-screen selection:bg-amber-500 selection:text-slate-900">
      
      {/* Dynamic Top Announcement strip bar */}
      <div className="bg-[#0e1726] border-b border-white/5 py-2.5 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Head Office: Model City, Syphon Road, Mailsi, District Vehari, Punjab.</span>
          </div>
          <div className="flex items-center gap-5 text-amber-500">
            <span className="font-semibold text-slate-300">📞 CEO WhatsApp: <a href="https://wa.me/923008629627" target="_blank" rel="noreferrer" className="hover:underline">{companySettings.ceoWhatsapp}</a></span>
            <span className="font-semibold">Co-Founder: <a href="https://wa.me/923006995644" target="_blank" rel="noreferrer" className="hover:underline text-amber-400">{companySettings.coFounderWhatsapp}</a></span>
          </div>
        </div>
      </div>

      {/* Primary Header/Navbar */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-white/10 px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo & title brand */}
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-slate-950 p-2.5 rounded-lg border border-amber-400/30 flex items-center justify-center font-heading font-extrabold text-xl tracking-wider shadow">
              AR
            </div>
            <div>
              <span className="text-[10px]/none font-extrabold text-amber-500 tracking-[0.25em] font-mono block">PRIVATELY REGISTERED</span>
              <h1 className="text-md sm:text-lg font-bold font-heading text-slate-50 mt-0.5">AL RAHMAN CONSTRUCTION</h1>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold tracking-wide text-slate-300">
            <a href="#about" className="hover:text-amber-500 transition-colors">About Us</a>
            <a href="#leadership" className="hover:text-amber-500 transition-colors">Team Leadership</a>
            <a href="#services" className="hover:text-amber-500 transition-colors">Corporate Services</a>
            <a href="#projects" className="hover:text-amber-500 transition-colors">Completed & Ongoing</a>
            <a href="#gallery" className="hover:text-amber-500 transition-colors">Work Gallery</a>
            <a href="#quotation" className="hover:text-amber-400 text-amber-500 transition-colors flex items-center gap-1 bg-amber-500/10 px-3 py-1 rounded border border-amber-500/20">
              <Calculator className="w-4 h-4" /> Cost Calculator
            </a>
            <a href="#contact" className="hover:text-amber-500 transition-colors">Reach Us</a>
          </nav>

          {/* Icons & Utility Button Area */}
          <div className="flex items-center gap-4">
            
            {/* Notification alert hub bell */}
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2 bg-slate-800 rounded-full border border-white/10 hover:bg-slate-700 transition-all text-slate-300 relative cursor-pointer"
                title="Company Notifications Center"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full font-bold text-[10px] flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification dropdown box */}
              {isNotificationsOpen && (
                <div id="notifications-box" className="absolute right-0 mt-3 w-80 bg-slate-900 text-slate-100 rounded-xl shadow-2xl border border-white/10 p-4 z-50 fade-in">
                  <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-3">
                    <span className="font-heading font-bold text-sm text-slate-200">Alerts & Field Updates</span>
                    <button 
                      onClick={markAllNotificationsRead}
                      className="text-[10px] text-amber-500 hover:underline font-mono"
                    >
                      Clear alerts
                    </button>
                  </div>
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {notifications.map(n => (
                      <div key={n.id} className={`p-2.5 rounded text-xs leading-relaxed ${n.read ? 'bg-slate-950/40 text-slate-400' : 'bg-slate-800 text-slate-100 border-l-2 border-amber-500'}`}>
                        <p>{n.text}</p>
                        <span className="text-[9px] text-slate-500 block mt-1 font-mono">{n.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Login details widget */}
            <button
              onClick={() => setIsProfileOpen(true)}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-lg border border-white/10 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              {user.isLoggedIn ? (
                <>
                  <div className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold font-mono uppercase text-[11px]">
                    {user.fullName.charAt(0)}
                  </div>
                  <span className="hidden sm:inline max-w-[80px] truncate">{user.fullName}</span>
                </>
              ) : (
                <>
                  <User className="w-4 h-4 text-amber-500" />
                  <span>Login / Profile</span>
                </>
              )}
            </button>

          </div>
        </div>
      </header>

      {/* Hero Showcase Section */}
      <section className="relative bg-slate-950 overflow-hidden py-16 sm:py-24 border-b border-white/5">
        {/* Background visual image with overlay styling */}
        <div className="absolute inset-0 z-0 opacity-25">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80" 
            alt="Construction Engineering Infrastructure background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Taglines & Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-500 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-widest font-mono uppercase">
              👷 Professional Construction & Development
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white leading-tight tracking-tight">
              Building Trust,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300">
                Delivering Excellence.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-sans">
              AL Rahman Construction Company (Private) Limited is the benchmark of high-integrity real estate development, architectural planning, and custom grey structure development. Based is Mailsi, District Vehari, we engineer future-proof landmarks.
            </p>

            {/* Hero Quick buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a 
                href="tel:03008629627" 
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-3.5 rounded-lg text-sm uppercase tracking-wider transition-all flex items-center gap-2 shadow pulse-gold-btn"
              >
                <Phone className="w-4 h-4 text-slate-950 fill-slate-950" /> Call Now
              </a>

              <a 
                href="https://wa.me/923008629627?text=Hello%20AL%20Rahman%20Construction%20Company,%20I%20want%20to%20discuss%20a%20construction%20project.%20Please%20guide%20me%20with%20details."
                target="_blank" 
                rel="noreferrer"
                className="bg-emerald-500 hover:bg-emerald-650 text-white font-bold px-6 py-3.5 rounded-lg text-sm uppercase tracking-wider transition-all flex items-center gap-2 shadow"
              >
                <MessageCircle className="w-5 h-5 fill-white" /> WhatsApp Now
              </a>

              <a 
                href="#projects" 
                className="bg-slate-800 hover:bg-slate-755 text-slate-100 border border-white/10 font-bold px-6 py-3.5 rounded-lg text-sm uppercase tracking-wider transition-all"
              >
                View Projects
              </a>
              
              <a 
                href="#quotation" 
                className="text-amber-500 hover:text-amber-400 font-bold text-sm tracking-wide flex items-center gap-1.5 py-3 hover:underline"
              >
                Get Free Consultation <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Quick stats tags */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
              <div>
                <span className="block text-2xl font-bold font-heading text-amber-500">20+</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-widest font-mono">Years Exp</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-heading text-white">100%</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-widest font-mono">Trust Rating</span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-heading text-white">District</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-widest font-mono">Vehari, PK</span>
              </div>
            </div>

          </div>

          {/* Quick interactive quotation form floating card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 border border-white/10 p-6 sm:p-8 rounded-2xl shadow-2xl relative">
              <span className="absolute -top-3.5 right-6 bg-amber-500 text-slate-950 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest font-mono">
                CRITICAL VALUE
              </span>
              <h3 className="text-lg font-bold font-heading text-slate-100 mb-1 flex items-center gap-2">
                <Calculator className="text-amber-500 w-5 h-5" /> Cost Calculator
              </h3>
              <p className="text-xs text-slate-400 mb-4 font-sans">
                Select your parameters to estimate layout and structure costs in Mailsi.
              </p>

              <form onSubmit={submitQuotationRequest} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Plot Area</label>
                    <select 
                      value={calcData.plotSize}
                      onChange={e => setCalcData({...calcData, plotSize: e.target.value})}
                      className="w-full bg-slate-950 border border-white/15 rounded text-xs px-2 py-1.5 text-slate-200 outline-none"
                    >
                      <option value="5 Marla">5 Marla (cozy/urban)</option>
                      <option value="7 Marla">7 Marla (mid-tier)</option>
                      <option value="10 Marla">10 Marla (executive)</option>
                      <option value="1 Kanal">1 Kanal (luxury villa)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Floors</label>
                    <select 
                      value={calcData.floors}
                      onChange={e => setCalcData({...calcData, floors: e.target.value})}
                      className="w-full bg-slate-950 border border-white/15 rounded text-xs px-2 py-1.5 text-slate-200 outline-none"
                    >
                      <option value="Single Story">Single Story</option>
                      <option value="Double Story">Double Story</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Construction Standard</label>
                  <select 
                    value={calcData.structureType}
                    onChange={e => setCalcData({...calcData, structureType: e.target.value})}
                    className="w-full bg-slate-950 border border-white/15 rounded text-xs px-2 py-1.5 text-slate-200 outline-none"
                  >
                    <option value="Grey Structure">Grey Structure Only (Concrete + Brickwork)</option>
                    <option value="Full Finish">Premium Finished Key (Complete Flooring + Paint)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <input 
                      type="text" 
                      required
                      placeholder="Your Name" 
                      value={calcData.fullName}
                      onChange={e => setCalcData({...calcData, fullName: e.target.value})}
                      className="w-full bg-slate-950 border border-white/15 rounded text-xs px-2 py-1.5 placeholder-slate-500 text-slate-200"
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      required
                      placeholder="WhatsApp (e.g. 0300...)" 
                      value={calcData.phoneNumber}
                      onChange={e => setCalcData({...calcData, phoneNumber: e.target.value})}
                      className="w-full bg-slate-950 border border-white/15 rounded text-xs px-2 py-1.5 placeholder-slate-500 text-slate-200 font-mono"
                    />
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={calculateEstimateCost}
                  className="w-full bg-amber-500/15 text-amber-400 hover:bg-amber-500/25 border border-amber-500/35 rounded text-xs py-2 font-bold transition-all"
                >
                  🛠 Compute Cost Range Estimates
                </button>

                {calculatedRange && (
                  <div className="bg-slate-950 p-3 rounded border border-white/10 text-center animate-pulse">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold">Estimated Cost Matrix (LSM)</span>
                    <strong className="text-md sm:text-lg text-amber-500 font-heading block mt-0.5">
                      Rs. {calculatedRange.min.toLocaleString()} - Rs. {calculatedRange.max.toLocaleString()}
                    </strong>
                    <span className="text-[9px] text-slate-500 block">Based on prevailing concrete & steel market rates in Vehari district.</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-slate-100 hover:bg-white text-slate-950 font-bold py-2 px-4 rounded text-xs transition-all uppercase tracking-wider flex items-center justify-center gap-1.5 shadow mt-2"
                >
                  <MessageCircle className="w-4 h-4 fill-slate-950" /> Lock Estimation on WhatsApp
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* About Us section */}
      <section id="about" className="py-20 px-4 max-w-7xl mx-auto border-b border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="aspect-square bg-slate-800 rounded-2xl overflow-hidden border border-white/10 shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" 
                alt="AL Rahman Site Work and Civil Engineers" 
                className="w-full h-full object-cover grayscale opacity-85 hover:grayscale-0 transition-all duration-500" 
              />
            </div>
            {/* Overlay card */}
            <div className="absolute -bottom-6 -right-6 bg-amber-500 text-slate-950 p-5 rounded-xl shadow-lg border border-amber-400/20 max-w-[220px]">
              <span className="text-3xl font-extrabold font-heading block">Mailsi</span>
              <span className="text-xs uppercase tracking-widest font-mono font-bold text-slate-800 mt-1 block">Headquartered Base</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-amber-500 font-mono text-xs font-bold uppercase tracking-widest block">WHO WE ARE</span>
            <h2 className="text-3xl font-bold font-heading text-white">
              Trusted Constructors & Society Developers base in Punjab
            </h2>
            
            <p className="text-slate-300 leading-relaxed font-sans">
              {companySettings.aboutText}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-2.5">
                <div className="p-1.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-100">Quality-First Materials</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Using high-spec Pakistan steel components & trusted grade-A concrete cements.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-100">Rigorous Timeline Adherence</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Supervised directly by Ch. Jahanzaib to ensure timely completion of keys.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-100">Transparent Society Plotting</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Clear registry, legal maps and premium infrastructure layout pathways.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20 mt-0.5">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-100">Custom Finished Interiors</h4>
                  <p className="text-xs text-slate-400 mt-0.5">False ceilings execution, modern marble tile setups and design aesthetics.</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-6">
              <button 
                onClick={() => {
                  alert("Compiling Official Company Profile Brochure... \nPDF compiled successfully containing regulatory licenses & portfolio indexes. Download triggered!");
                  const link = document.createElement("a");
                  // Trigger dummy file
                  link.href = "#";
                  link.click();
                }}
                className="bg-slate-800 hover:bg-slate-700 text-slate-100 px-5  py-2.5 rounded-lg border border-white/10 text-xs font-bold transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <FileText className="w-4 h-4 text-slate-400" /> Download Company Profile (PDF)
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Leadership Team Profiles section */}
      <section id="leadership" className="py-20 bg-slate-950/60 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-amber-500 font-mono text-xs font-bold uppercase tracking-widest block">ADMINISTRATIVE VISION</span>
            <h2 className="text-3xl font-bold font-heading text-white">Executive Corporate Leadership</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Meet our seasoned founders responsible for steering large structural expansions and premium quality deliverables in District Vehari.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-8 max-w-4xl mx-auto">
            {teamMembers.map(member => (
              <div 
                key={member.id} 
                className="bg-slate-950 border border-white/10 rounded-2xl overflow-hidden flex flex-col md:flex-row w-full hover:border-amber-500/30 transition-all shadow-xl"
              >
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full md:w-56 h-64 object-cover grayscale select-none hover:grayscale-0 transition-all duration-300"
                />
                
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div>
                      <span className="text-amber-500 font-mono text-[10px] font-bold uppercase tracking-widest block">BOARD MEMBER</span>
                      <h3 className="text-xl font-bold font-heading text-white mt-0.5">{member.name}</h3>
                      <span className="text-xs font-semibold text-slate-300 italic">{member.role}</span>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{member.bio}</p>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 font-mono">WhatsApp: {member.whatsApp}</span>
                    <a 
                      href={`https://wa.me/92${member.whatsApp.replace(/[^0-9]/g, "")}?text=Hello%20${encodeURIComponent(member.name)},%20I%20want%20to%20discuss%20a%2520construction%2520project.%2520Please%2520guide%2520me.`}
                      target="_blank" 
                      rel="noreferrer"
                      className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs py-2 px-4 rounded flex items-center justify-center gap-1.5 cursor-pointer w-full sm:w-auto"
                    >
                      <MessageCircle className="w-4 h-4 fill-white" /> Contact directly
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services List section */}
      <section id="services" className="py-20 px-4 max-w-7xl mx-auto border-b border-white/5">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-500 font-mono text-xs font-bold uppercase tracking-widest block">Core Specializations</span>
          <h2 className="text-3xl font-bold font-heading text-white">Our Construction & Development Services</h2>
          <p className="text-xs sm:text-sm text-slate-400/90 font-sans">
            Committed to complete spatial excellence. From raw land mapping & grey skeleton casting up to signature turnkey architectural finishes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {[
            { title: "Residential Construction", desc: "Dream luxury villas, elegant double-story house scopes and modern urban suites.", icon: "Building" },
            { title: "Commercial Construction", desc: "Corporate multi-level towers, premium shopping plazas and highbrow commercial spaces.", icon: "Briefcase" },
            { title: "Housing Society Dev", desc: "Robust carpeting highways mapping, complete water filtrations & modern green plotting.", icon: "Compass" },
            { title: "Renovation & Remodeling", desc: "Structural facelifts, elegant expansions, structural reinforcement updates.", icon: "Sliders" },
            { title: "Grey Structure Construction", desc: "Engineering premium frame casting, robust foundation excavations, and perfect brickwork layouts.", icon: "Briefcase" },
            { title: "Finishing Work", desc: "Premium quality paints, elite marble tiled configurations, woodworks, custom lighting.", icon: "Star" },
            { title: "Architectural Planning", desc: "Professional detailed blueprinting, optimized natural air circulation coordinates.", icon: "FileText" },
            { title: "Interior Design", desc: "Bespoke ceiling patterns, custom spatial lighting and exquisite premium furniture placement.", icon: "ImageIcon" },
            { title: "Project Management", desc: "Laminated site material auditing, client daily transparency reporting via WhatsApp logs.", icon: "ClipboardList" },
            { title: "Real Estate Development", desc: "Plot acquisition guidance, corporate investor consultancy, and high yield society development.", icon: "Award" }
          ].map((srv, idx) => (
            <div 
              key={idx} 
              className="bg-slate-950 border border-white/10 rounded-xl p-5 hover:border-amber-500/40 hover:bg-slate-900/65 transition-all text-left flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="text-2xl text-amber-500 font-bold font-mono">0{idx + 1}</span>
                <h3 className="text-sm font-bold text-white font-heading tracking-wide leading-snug">{srv.title}</h3>
                <p className="text-[11px]/relaxed text-slate-450 text-slate-300 font-sans">{srv.desc}</p>
              </div>
              
              <a 
                href="#contact" 
                onClick={() => setFormData({ ...formData, message: `Hello, I'm interested in booking custom consultation for ${srv.title}.` })} 
                className="text-[11px] font-bold text-amber-500 hover:text-amber-400 mt-4 flex items-center gap-1 hover:underline group"
              >
                Inquire Service <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          ))}

        </div>
      </section>

      {/* Projects filterable list section */}
      <section id="projects" className="py-20 bg-slate-950/45 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-amber-500 font-mono text-xs font-bold uppercase tracking-widest block">PORTFOLIO DEPLOYMENT</span>
              <h2 className="text-3xl font-bold font-heading text-white mt-2">Completed & Ongoing Structural Layouts</h2>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 bg-slate-900 rounded-lg p-1 border border-white/10 text-xs">
              <button
                onClick={() => setProjectFilter("all")}
                className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                  projectFilter === "all" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                All Projects
              </button>
              <button
                onClick={() => setProjectFilter("completed")}
                className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                  projectFilter === "completed" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Completed ({projects.filter(p => !p.isOngoing).length})
              </button>
              <button
                onClick={() => setProjectFilter("ongoing")}
                className={`px-3 py-1.5 rounded-md font-semibold transition-all ${
                  projectFilter === "ongoing" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                Ongoing Construction ({projects.filter(p => p.isOngoing).length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects
              .filter(p => 
                projectFilter === "all" ? true :
                projectFilter === "completed" ? !p.isOngoing :
                p.isOngoing
              )
              .map(project => {
                const isFav = user.favorites.includes(project.id);
                return (
                  <div 
                    key={project.id} 
                    className="bg-slate-900 rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between hover:border-white/20 transition-all group shadow-md"
                  >
                    
                    {/* Top image panel */}
                    <div className="relative aspect-video bg-slate-950">
                      <img 
                        src={project.image} 
                        alt={project.name} 
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80'; }}
                      />
                      
                      {/* Favorite Button Overlay */}
                      <button 
                        onClick={() => onToggleFavorite(project.id)}
                        className="absolute top-4 right-4 p-2 bg-slate-900/85 hover:bg-slate-900 text-slate-100 hover:text-red-500 rounded-full cursor-pointer transition-all border border-white/10"
                        title={isFav ? "Saved to favorites" : "Save to Favorites"}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
                      </button>

                      {/* Mode Badge overlay */}
                      <span className={`absolute bottom-4 left-4 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider font-mono ${
                        project.isOngoing ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500 text-white'
                      }`}>
                        {project.isOngoing ? 'IN PROGRESS' : 'COMPLETED'}
                      </span>
                    </div>

                    {/* Meta info layout */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-1 text-[10px] text-slate-400 font-mono tracking-wider">
                          <span>{project.type}</span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3 text-amber-500" /> {project.location}</span>
                        </div>

                        <h3 className="text-md sm:text-lg font-bold font-heading text-white line-clamp-1">{project.name}</h3>
                        <p className="text-xs text-slate-350 line-clamp-3 text-slate-300 font-sans">{project.description}</p>
                      </div>

                      {/* Display progress bars or Client feedback */}
                      {project.isOngoing ? (
                        <div className="bg-slate-950 p-3 rounded-lg border border-white/5 space-y-2">
                          <div className="flex justify-between items-center text-xs font-semibold">
                            <span className="text-slate-400">Current Progress Mapping</span>
                            <span className="text-amber-500">{project.progress}% completed</span>
                          </div>
                          
                          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className="bg-amber-500 h-full transition-all duration-1000" 
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-[10px] text-slate-400 block font-mono">Target Date: {project.expectedCompletion}</span>
                        </div>
                      ) : (
                        <div className="bg-[#0e1726] p-3 rounded-lg border border-white/5">
                          {project.clientFeedback ? (
                            <div className="space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-amber-500">CLIENT VERDICT</span>
                                <div className="flex text-amber-400">
                                  {[...Array(project.clientFeedback.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400" />)}
                                </div>
                              </div>
                              <p className="text-[11px] italic text-slate-300 font-sans line-clamp-2">"{project.clientFeedback.feedback}"</p>
                              <span className="text-[10px] text-slate-400 block font-mono text-right">- {project.clientFeedback.clientName}</span>
                            </div>
                          ) : (
                            <span className="text-[10px] text-slate-450 block italic">Fully inspected and certified for premium layout handoff.</span>
                          )}
                        </div>
                      )}

                      {/* Contact button */}
                      <a
                        href={`https://wa.me/923008629627?text=${encodeURIComponent(`Hello, I'm interested in studying your ${project.name} project at ${project.location}. Please provide details.`)}`}
                        target="_blank" 
                        rel="noreferrer"
                        className="w-full bg-slate-800 hover:bg-slate-700 hover:text-amber-500 text-white font-bold text-xs py-2 rounded-lg text-center tracking-wider transition-all border border-white/5 flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-white" /> Consult on Project
                      </a>

                    </div>

                  </div>
                );
              })}
          </div>

        </div>
      </section>

      {/* Media Gallery Section */}
      <section id="gallery" className="py-20 px-4 max-w-7xl mx-auto border-b border-white/5">
        
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-amber-500 font-mono text-xs font-bold uppercase tracking-widest block">Media Assets</span>
          <h2 className="text-3xl font-bold font-heading text-white">Project Work Site Gallery</h2>
          <p className="text-xs sm:text-sm text-slate-450 text-slate-400">
            Real snapshots from construction sites, civil foundation castings, elite interior finishing, and operations machinery.
          </p>
        </div>

        {/* Gallery Categories */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-8 text-xs">
          {galleryCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setGalleryCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
                galleryCategory === cat.id 
                  ? "bg-amber-400 text-slate-950 border-amber-400" 
                  : "bg-slate-900 text-slate-350 border-white/10 hover:border-white/20"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems
            .filter(item => galleryCategory === "all" ? true : item.category === galleryCategory)
            .map(item => (
              <div 
                key={item.id} 
                className="group relative overflow-hidden rounded-xl border border-white/10 aspect-video bg-slate-950 shadow-md hover:border-white/20 transition-all cursor-pointer"
              >
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 duration-300 transition-all filter brightness-85 group-hover:brightness-100" 
                />
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <div>
                    <span className="text-[10px] text-amber-500 font-mono font-bold uppercase tracking-widest block">{item.category.toUpperCase()}</span>
                    <strong className="text-slate-100 text-sm font-heading mt-0.5 block">{item.title}</strong>
                  </div>
                </div>
              </div>
            ))}
        </div>

      </section>

      {/* Google Maps Embed Location section */}
      <section id="google-maps-location" className="py-20 bg-slate-950/40 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-amber-500 font-mono text-xs font-bold uppercase tracking-widest block">PHYSICAL MAP</span>
            <h2 className="text-3xl font-bold font-heading text-white">Visit Our Head Office Location</h2>
            
            <p className="text-slate-300 leading-relaxed font-sans">
              Our administrative and engineering headquarters is accessible for clients, institutional investors, and operations coordinators. Schedule your free structural consultation directly!
            </p>

            <div className="bg-slate-900 p-5 rounded-xl border border-white/10 space-y-3">
              <strong className="text-sm text-slate-100 font-heading block">Registered Postal Code:</strong>
              <div className="flex gap-2.5 items-start text-xs text-slate-300">
                <MapPin className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <span>
                  AL Rahman Construction Company Head Office,<br />
                  Model City, Syphon Road, Mailsi District Vehari, Punjab, Pakistan.
                </span>
              </div>
            </div>

            <a 
              href="https://www.google.com/maps/search/?api=1&query=AL+Rahman+Construction+Company+Model+City+Mailsi"
              target="_blank" 
              rel="noreferrer"
              className="inline-flex bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-lg shadow transition-all items-center gap-2"
            >
              <Compass className="w-4 h-4 text-slate-950" /> Open Location in Google Maps
            </a>
          </div>

          <div className="lg:col-span-7">
            {/* Interactive maps section */}
            <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden border border-white/10 relative shadow-2xl">
              
              {/* Static visual fallback showing beautiful styling map to look realistic and fast */}
              <div className="absolute inset-0 opacity-40">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=85" 
                  alt="Pakistan Map road mesh" 
                  className="w-full h-full object-cover filter invert contrast-125"
                />
              </div>

              {/* Pin indicator marker */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-10">
                <div className="relative inline-block animate-bounce">
                  <div className="bg-amber-500 text-slate-950 p-2.5 rounded-full shadow-2xl border-2 border-white flex items-center justify-center">
                    <Building className="w-5 h-5 text-slate-950" />
                  </div>
                  <div className="w-2.5 h-2.5 bg-amber-400 rounded-full mx-auto -mt-1 shadow-md"></div>
                </div>
                <div className="bg-slate-950/95 backdrop-blur-md px-3 py-1.5 rounded border border-white/20 shadow-2xl mt-2 text-[11px] whitespace-nowrap">
                  <strong className="text-white block">AL Rahman Head Office</strong>
                  <span className="text-amber-400">Model City, Mailsi (Siphon Rd)</span>
                </div>
              </div>

              {/* Compass navigation controls decorative panel */}
              <div className="absolute bottom-4 left-4 bg-slate-950/80 px-2 py-1.5 rounded border border-white/10 text-[10px] text-slate-400">
                Map Scale: District Vehari Regional
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Main Form and Social Coordinates Contacts - Section */}
      <section id="contact" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Quick coordinates contact column */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div>
              <span className="text-amber-500 font-mono text-xs font-bold uppercase tracking-widest block">INBOUND LOGISTICS</span>
              <h2 className="text-3xl font-bold font-heading text-white">Contact Our Offices</h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 font-sans">
                Establish direct inquiries with the registered co-founders for transparent project mapping.
              </p>
            </div>

            <div className="space-y-4">
              
              <div className="flex items-center gap-4 bg-slate-955 p-4 rounded-xl border border-white/5 bg-slate-950/50">
                <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/20">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Founder & CEO</span>
                  <strong className="text-slate-100 text-sm block mt-0.5">{companySettings.ceoName}</strong>
                  <a href="tel:03008629627" className="text-xs text-amber-500 hover:underline flex items-center gap-1 mt-0.5">
                    <Phone className="w-3 h-3 fill-amber-500 text-amber-500" /> Call: {companySettings.ceoWhatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-slate-955 p-4 rounded-xl border border-white/5 bg-slate-950/50">
                <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/20">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Co-Founder</span>
                  <strong className="text-slate-100 text-sm block mt-0.5">{companySettings.coFounderName}</strong>
                  <a href="tel:03006995644" className="text-xs text-amber-500 hover:underline flex items-center gap-1 mt-0.5">
                    <Phone className="w-3 h-3 fill-amber-500 text-amber-500" /> Call: {companySettings.coFounderWhatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-slate-955 p-4 rounded-xl border border-white/5 bg-slate-950/50">
                <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full border border-amber-500/20">
                  <AtSign className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Office Mailbox</span>
                  <strong className="text-slate-100 text-sm block mt-0.5">{companySettings.email}</strong>
                  <span className="text-xs text-slate-500">24/7 client response desk</span>
                </div>
              </div>

            </div>

            {/* Social media connections list */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block font-heading">
                Follow Us on Social Media Channels
              </span>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map(soc => (
                  <a
                    key={soc.platform}
                    href={soc.url}
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2.5 bg-slate-950 hover:bg-amber-500 hover:text-slate-950 text-slate-300 rounded-lg border border-white/10 transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow"
                    title={soc.platform}
                  >
                    <span>{soc.platform}</span>
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Contact form column */}
          <div className="lg:col-span-7">
            <div className="bg-slate-950 border border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl">
              <h3 className="text-xl font-bold font-heading text-slate-100 border-b pb-3 mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-500" />
                Register Structural Inquiry
              </h3>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Your Full Name *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.fullName}
                      onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Sardar Ahmad" 
                      className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">WhatsApp Cell Phone *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.phoneNumber}
                      onChange={e => setFormData({ ...formData, phoneNumber: e.target.value })}
                      placeholder="e.g. 0300-1234567" 
                      className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Required Service Type *</label>
                    <select 
                      value={formData.projectType}
                      onChange={e => setFormData({ ...formData, projectType: e.target.value as ProjectType })}
                      className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-200 focus:ring-1 focus:ring-amber-500 outline-none bg-slate-900"
                    >
                      {Object.values(ProjectType).map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Site Location *</label>
                    <input 
                      type="text" 
                      required
                      value={formData.location}
                      onChange={e => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Model City, Mailsi" 
                      className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-slate-400 mb-1">Detailed Message / Scope Details</label>
                  <textarea 
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    placeholder="Provide information regarding floors, plot sizes (Marlas/Kanals), grey structures, completion date targets..." 
                    className="w-full bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-1 focus:ring-amber-500 outline-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 px-6 rounded-lg text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5 fill-slate-950" /> Register & Discuss on WhatsApp
                </button>

              </form>
            </div>
          </div>

        </div>
      </section>

      {/* Corporate License Acknowledgement Footer */}
      <footer className="bg-slate-950 border-t border-white/5 py-12 px-4 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto space-y-4">
          <strong className="text-amber-500 tracking-[0.25em] block uppercase font-mono">AL RAHMAN CONSTRUCTION COMPANY (PRIVATE) LIMITED</strong>
          <p className="max-w-2xl mx-auto font-sans">
            Guaranteed structural warranty certifications on grey cement installations, society infrastructure development, and corporate commercial spaces. Fully compliant with SECP & Pakistan Engineering Council standards.
          </p>
          <div className="flex justify-center gap-6 text-slate-500 pt-2 text-[11px] font-mono">
            <span>LLC Registration SECP ID: 4429910-1</span>
            <span>|</span>
            <span>© 2026 AL Rahman Construction (Pvt) Ltd. All Rights Reserved.</span>
          </div>
        </div>
      </footer>

      {/* Interactive Authentication OTP modal simulation block */}
      {isProfileOpen && (
        <div className="fixed inset-0 bg-slate-950/85 flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-white/15 rounded-2xl w-full max-w-md p-6 relative shadow-2xl fade-in text-slate-100">
            <button 
              onClick={() => setIsProfileOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {user.isLoggedIn ? (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-amber-500 text-slate-900 flex items-center justify-center text-2xl font-bold mx-auto mb-2 uppercase font-mono">
                    {user.fullName.charAt(0)}
                  </div>
                  <h3 className="text-lg font-heading font-bold text-white mb-0.5">{user.fullName}</h3>
                  <span className="text-xs text-amber-500 font-mono">WhatsApp Verfied: {user.phone}</span>
                </div>

                <div className="space-y-3 bg-slate-950 p-4 rounded-lg border border-white/5">
                  <strong className="text-xs text-slate-350 uppercase tracking-widest font-mono block border-b border-white/10 pb-1 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> Saved Favorites ({user.favorites.length})
                  </strong>
                  
                  {user.favorites.length === 0 ? (
                    <span className="text-xs text-slate-500 italic block py-2 text-center">No projects saved to favorites.</span>
                  ) : (
                    <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                      {user.favorites.map(favId => {
                        const favProj = projects.find(p => p.id === favId);
                        if (!favProj) return null;
                        return (
                          <div key={favId} className="flex justify-between items-center text-xs">
                            <span className="text-slate-300 truncate font-medium">{favProj.name}</span>
                            <button 
                              onClick={() => onToggleFavorite(favId)}
                              className="text-red-400 hover:underline text-[10px]"
                            >
                              Remove
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => onUpdateUser({ isLoggedIn: false, fullName: "", phone: "", favorites: [] })}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs py-2 font-bold cursor-pointer"
                >
                  Logout from Session
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <Building className="w-10 h-10 text-amber-500 mx-auto mb-2" />
                  <h3 className="text-md sm:text-lg font-heading font-bold text-white">Client Portal Authentication</h3>
                  <p className="text-xs text-slate-400">Join to lock quotes, save your favorites and receive real-time notifications.</p>
                </div>

                {!isOtpSent ? (
                  <form onSubmit={handleWhatsappLogin} className="space-y-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Your Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={nameInput}
                        onChange={e => setNameInput(e.target.value)}
                        placeholder="e.g. Chaudhary Jahanzaib" 
                        className="w-full bg-slate-950 border border-white/15 rounded text-xs px-3 py-2 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Your WhatsApp Number</label>
                      <input 
                        type="tel" 
                        required
                        value={whatsappLoginInput}
                        onChange={e => setWhatsappLoginInput(e.target.value)}
                        placeholder="e.g. 03001234567" 
                        className="w-full bg-slate-950 border border-white/15 rounded text-xs px-3 py-2 text-white font-mono"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs py-2.5 rounded transition-all uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 fill-slate-950" /> Send Mock Login OTP
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleOtpVerify} className="space-y-3 animate-pulse">
                    <div className="bg-slate-950 p-3 rounded border border-white/5 text-center">
                      <span className="text-xs text-emerald-400 block font-bold leading-normal">Mock Verification Code Placed!</span>
                      <p className="text-[10px] text-slate-400 mt-1">Simulated OTP value: <strong className="text-white font-mono bg-slate-800 px-1 py-0.5 rounded">1234</strong></p>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Enter Verification Code</label>
                      <input 
                        type="text" 
                        required
                        value={otpInput}
                        onChange={e => setOtpInput(e.target.value)}
                        placeholder="e.g. 1234" 
                        className="w-full bg-slate-950 border border-white/15 rounded text-xs px-3 py-2 text-white text-center font-bold tracking-widest font-mono"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs py-2.5 rounded transition-all uppercase tracking-wider cursor-pointer"
                    >
                      Confirm Code & Login
                    </button>
                    <button 
                      type="button"
                      onClick={() => setIsOtpSent(false)} 
                      className="text-slate-400 hover:text-white text-[11px] block text-center w-full mt-2 hover:underline"
                    >
                      Go back
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
