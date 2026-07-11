/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, ArrowRight, Search, ShieldCheck } from "lucide-react";
import { LogoTemplate } from "../types";
import { generateSvgLogo } from "../utils/logoEngine";

interface TemplatesListProps {
  onSelectTemplate: (template: LogoTemplate) => void;
}

export default function TemplatesList({ onSelectTemplate }: TemplatesListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");

  const templates: LogoTemplate[] = [
    {
      id: "tpl-tech",
      name: "SupaBox",
      industry: "Technology",
      style: "Minimal",
      colors: ["blue", "silver"],
      description: "Sleek tech grid optimized for DevOps, Cloud hosts and SaaS platforms.",
      config: {
        businessName: "SupaBox",
        businessSlogan: "CLOUD DEPLOYMENT CORPS",
        industry: "Technology",
        logoStyle: "Minimal",
        primaryColor: "blue",
        secondaryColor: "silver",
        typography: "tech",
        iconStyle: "minimal",
        logoShape: "hexagon",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-dining",
      name: "Olio",
      industry: "Restaurant",
      style: "Elegant",
      colors: ["green", "gold"],
      description: "Fine dine bistro crest evoking organic botanicals and vintage craft.",
      config: {
        businessName: "Olio",
        businessSlogan: "FINE DINING BISTRO",
        industry: "Restaurant",
        logoStyle: "Elegant",
        primaryColor: "green",
        secondaryColor: "gold",
        typography: "serif",
        iconStyle: "classic",
        logoShape: "circle",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-gaming",
      name: "StrikePlay",
      industry: "Gaming",
      style: "Neon",
      colors: ["purple", "red"],
      description: "Esports ready aggressive shielding with glowing controller blurs.",
      config: {
        businessName: "StrikePlay",
        businessSlogan: "ESPORTS CHAMPIONS",
        industry: "Gaming",
        logoStyle: "Neon",
        primaryColor: "purple",
        secondaryColor: "red",
        typography: "modern",
        iconStyle: "minimal",
        logoShape: "triangle",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-medical",
      name: "PulseMD",
      industry: "Medical",
      style: "Corporate",
      colors: ["blue", "green"],
      description: "Symmetrical wellness nodes ideal for telehealth and biotech.",
      config: {
        businessName: "PulseMD",
        businessSlogan: "HEALTHCARE LOGISTIC SYSTEM",
        industry: "Medical",
        logoStyle: "Corporate",
        primaryColor: "blue",
        secondaryColor: "green",
        typography: "classic",
        iconStyle: "classic",
        logoShape: "circle",
        logoSize: 250,
        transparent: false,
        background: "light"
      }
    },
    {
      id: "tpl-finance",
      name: "Goldman",
      industry: "Finance",
      style: "Luxury",
      colors: ["gold", "black"],
      description: "Deep luxury serif monogram perfect for wealth advisors and venture capital.",
      config: {
        businessName: "Goldman",
        businessSlogan: "PRIVATE ASSET VENTURES",
        industry: "Finance",
        logoStyle: "Luxury",
        primaryColor: "gold",
        secondaryColor: "black",
        typography: "serif",
        iconStyle: "classic",
        logoShape: "square",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-crypto",
      name: "Zenix",
      industry: "Crypto",
      style: "Neon",
      colors: ["purple", "blue"],
      description: "Decentralized node lines reflecting cryptography, ledger blocks and miners.",
      config: {
        businessName: "Zenix",
        businessSlogan: "DECENTRALIZED QUANT ANALYTICS",
        industry: "Crypto",
        logoStyle: "Neon",
        primaryColor: "purple",
        secondaryColor: "blue",
        typography: "tech",
        iconStyle: "minimal",
        logoShape: "hexagon",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-media",
      name: "PlayWave",
      industry: "YouTube",
      style: "3D",
      colors: ["red", "blue"],
      description: "Vibrant media play button polygon with depth offsets for streaming channels.",
      config: {
        businessName: "PlayWave",
        businessSlogan: "CREATOR MEDIA NETWORK",
        industry: "YouTube",
        logoStyle: "3D",
        primaryColor: "red",
        secondaryColor: "blue",
        typography: "modern",
        iconStyle: "minimal",
        logoShape: "circle",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-academia",
      name: "NovaAcad",
      industry: "Education",
      style: "Corporate",
      colors: ["blue", "purple"],
      description: "Trustworthy academic shield reflecting graduation torches and star orbits.",
      config: {
        businessName: "NovaAcad",
        businessSlogan: "COGNITIVE AI RESEARCH",
        industry: "Education",
        logoStyle: "Corporate",
        primaryColor: "blue",
        secondaryColor: "purple",
        typography: "classic",
        iconStyle: "classic",
        logoShape: "triangle",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-agency",
      name: "Stellar",
      industry: "Agency",
      style: "Gradient",
      colors: ["purple", "red"],
      description: "Modern brand consultancy layout using continuous abstract spiral star outlines.",
      config: {
        businessName: "Stellar",
        businessSlogan: "FULL SERVICE BRANDS",
        industry: "Agency",
        logoStyle: "Gradient",
        primaryColor: "purple",
        secondaryColor: "red",
        typography: "modern",
        iconStyle: "minimal",
        logoShape: "none",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-sports",
      name: "ApexFit",
      industry: "Sports",
      style: "Modern",
      colors: ["orange", "red"],
      description: "High velocity geometric controller wings for athletics and gaming clans.",
      config: {
        businessName: "ApexFit",
        businessSlogan: "UNLEASH THE POWER",
        industry: "Sports",
        logoStyle: "Modern",
        primaryColor: "orange",
        secondaryColor: "red",
        typography: "classic",
        iconStyle: "minimal",
        logoShape: "triangle",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-fashion",
      name: "Aura",
      industry: "Fashion",
      style: "Luxury",
      colors: ["gold", "black"],
      description: "High fashion coat-hanger lines intermingled with classic diamonds.",
      config: {
        businessName: "Aura",
        businessSlogan: "PREMIUM COUTURE ATELIER",
        industry: "Fashion",
        logoStyle: "Luxury",
        primaryColor: "gold",
        secondaryColor: "black",
        typography: "serif",
        iconStyle: "classic",
        logoShape: "circle",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-travel",
      name: "AeroGo",
      industry: "Travel",
      style: "Modern",
      colors: ["blue", "orange"],
      description: "Minimalist flying origami wing vectors ready for luxury transport agencies.",
      config: {
        businessName: "AeroGo",
        businessSlogan: "EXPLORE THE UNKNOWN",
        industry: "Travel",
        logoStyle: "Modern",
        primaryColor: "blue",
        secondaryColor: "orange",
        typography: "tech",
        iconStyle: "minimal",
        logoShape: "none",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    },
    {
      id: "tpl-realestate",
      name: "Altis",
      industry: "Real Estate",
      style: "Luxury",
      colors: ["gold", "black"],
      description: "Architectural dual-prism roofs layered over fine window layout details.",
      config: {
        businessName: "Altis",
        businessSlogan: "PREMIUM MODERN VILLAS",
        industry: "Real Estate",
        logoStyle: "Luxury",
        primaryColor: "gold",
        secondaryColor: "black",
        typography: "serif",
        iconStyle: "classic",
        logoShape: "square",
        logoSize: 250,
        transparent: false,
        background: "dark"
      }
    }
  ];

  const industries = [
    { value: "all", label: "All Sectors" },
    { value: "technology", label: "Technology" },
    { value: "dining", label: "Restaurant" },
    { value: "gaming", label: "Gaming" },
    { value: "medical", label: "Medical" },
    { value: "finance", label: "Finance" },
    { value: "crypto", label: "Crypto" },
    { value: "sports", label: "Sports" },
    { value: "fashion", label: "Fashion" }
  ];

  const filteredTemplates = templates.filter((tpl) => {
    const matchesSearch = tpl.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tpl.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesIndustry = selectedIndustry === "all" || 
                            tpl.industry.toLowerCase() === selectedIndustry ||
                            (selectedIndustry === "dining" && tpl.industry.toLowerCase() === "restaurant");

    return matchesSearch && matchesIndustry;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase">
          DESIGN FRAMEWORKS
        </span>
        <h1 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white">
          SaaS Presets &amp; Templates
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Unlock pre-configured geometric assets optimized by premium designers. Load any preset into the editor to iterate.
        </p>
      </div>

      {/* Control Bar: Search & Sector filter */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10 bg-white/40 dark:bg-black/30 p-4 rounded-2xl border border-slate-200 dark:border-white/5 backdrop-blur-sm relative overflow-hidden">
        
        {/* Ambient background glass overlay */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-2xl pointer-events-none" />

        {/* Search input */}
        <div className="relative w-full md:max-w-xs z-10">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search templates..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500/30"
          />
        </div>

        {/* Sector tags scrollable bar */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none z-10">
          {industries.map((ind) => (
            <button
              key={ind.value}
              onClick={() => setSelectedIndustry(ind.value)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all focus:outline-none ${
                selectedIndustry === ind.value
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400"
              }`}
            >
              {ind.label}
            </button>
          ))}
        </div>

      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTemplates.map((tpl) => {
          // Render miniature layout variant 0
          const microSvg = generateSvgLogo(tpl.config, 0);

          return (
            <div
              key={tpl.id}
              className="group rounded-3xl border border-slate-200 dark:border-white/5 bg-white dark:bg-[#0A0A0B] p-6 flex flex-col justify-between hover:shadow-xl hover:shadow-blue-500/5 transition-all hover:scale-[1.01] hover:border-white/10 relative overflow-hidden"
            >
              {/* Card micro glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-2xl pointer-events-none" />

              <div className="relative z-10">
                
                {/* Live Micro SVG container */}
                <div 
                  className="w-full aspect-square max-h-[180px] bg-black/60 border border-white/5 rounded-2xl flex items-center justify-center p-3 overflow-hidden shadow-inner cursor-pointer relative"
                  onClick={() => onSelectTemplate(tpl)}
                  dangerouslySetInnerHTML={{ __html: microSvg }}
                />

                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-blue-500 uppercase bg-blue-500/10 px-2 py-0.5 rounded-md">
                      {tpl.industry}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Style: {tpl.style}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">
                    {tpl.name} Preset
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

              </div>

              {/* Action Button footer */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between relative z-10">
                <div className="flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Commercial Ready</span>
                </div>
                
                <button
                  onClick={() => onSelectTemplate(tpl)}
                  className="inline-flex items-center space-x-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1.5 transition-transform"
                >
                  <span>Load Preset</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
