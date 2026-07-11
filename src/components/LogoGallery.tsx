/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from "react";
import { Search, Grid, Eye, Download, Copy, Sparkles, Filter, ChevronDown, Check } from "lucide-react";
import { LogoResult, LogoConfig } from "../types";
import { generateSvgLogo, getColorHexes } from "../utils/logoEngine";

interface LogoGalleryProps {
  onLoadInEditor: (config: LogoConfig) => void;
  showToast: (message: string, type?: "success" | "info" | "error") => void;
}

const CATEGORIES = ["All", "Technology", "Restaurant", "Gaming", "Fitness", "Medical", "Finance", "Crypto", "Fashion", "Real Estate", "YouTube", "Agency"];

export default function LogoGallery({ onLoadInEditor, showToast }: LogoGalleryProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(15);
  const [activeDetailLogo, setActiveDetailLogo] = useState<LogoResult | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Generate 60 unique gorgeous logos dynamically to fill the 50+ requirements
  const galleryLogos = useMemo(() => {
    const mockData = [
      { name: "Apex", slogan: "PEAK VELOCITY TECHNOLOGY", ind: "Technology", style: "Minimal", pri: "blue", sec: "silver", shape: "hexagon" },
      { name: "Veridian", slogan: "ORGANIC VEGAN DELIGHTS", ind: "Restaurant", style: "Elegant", pri: "green", sec: "gold", shape: "circle" },
      { name: "Fury", slogan: "ARCADE ARENA CHAMPIONS", ind: "Gaming", style: "Neon", pri: "red", sec: "purple", shape: "triangle" },
      { name: "CoreMD", slogan: "AUTONOMOUS WELLNESS PROTOCOL", ind: "Medical", style: "Corporate", pri: "blue", sec: "green", shape: "circle" },
      { name: "Prism", slogan: "BLOCKCHAIN INDEX LEDGER", ind: "Crypto", style: "Neon", pri: "purple", sec: "blue", shape: "hexagon" },
      { name: "Goldman", slogan: "VENTURE WEALTH SECURITIES", ind: "Finance", style: "Luxury", pri: "gold", sec: "black", shape: "square" },
      { name: "Altis", slogan: "BOUTIQUE RESIDENTIAL VILLAS", ind: "Real Estate", style: "Luxury", pri: "gold", sec: "black", shape: "square" },
      { name: "Aero", slogan: "EXPEDITED COURIER LOGISTICS", ind: "Travel", style: "Modern", pri: "blue", sec: "orange", shape: "none" },
      { name: "Bloom", slogan: "HIGH SEWING COUTURE", ind: "Fashion", style: "Luxury", pri: "gold", sec: "black", shape: "circle" },
      { name: "Spectra", slogan: "INTEGRATED CAMPAIGN STRATEGY", ind: "Agency", style: "Gradient", pri: "purple", sec: "red", shape: "none" },
      { name: "Dino", slogan: "INDIE GAMING CREATIVE LABS", ind: "Gaming", style: "Retro", pri: "green", sec: "orange", shape: "square" },
      { name: "StripeX", slogan: "GLOBAL CURRENCY ESCROW", ind: "Finance", style: "Modern", pri: "blue", sec: "purple", shape: "hexagon" },
      { name: "Nova", slogan: "COGNITIVE UNIVERSITY COGNITION", ind: "Education", style: "Corporate", pri: "blue", sec: "purple", shape: "triangle" },
      { name: "IronFit", slogan: "HARDCORE POWER POWERLIFTING", ind: "Fitness", style: "Modern", pri: "red", sec: "black", shape: "triangle" },
      { name: "Olio", slogan: "PREMIUM ITALIAN TRATTORIA", ind: "Restaurant", style: "Elegant", pri: "green", sec: "gold", shape: "circle" },
      { name: "Construct", slogan: "HEAVY INDUSTRIAL ARCHITECTURE", ind: "Construction", style: "Geometric", pri: "black", sec: "orange", shape: "square" },
      { name: "Vibe", slogan: "CREATIVE STREAMING CODES", ind: "YouTube", style: "3D", pri: "red", sec: "blue", shape: "circle" },
      { name: "Pulse", slogan: "CARDIOLOGY DIAGNOSTIC CENTER", ind: "Medical", style: "Corporate", pri: "blue", sec: "green", shape: "circle" },
      { name: "Boxput", slogan: "MODULAR SMART PACKAGING", ind: "Technology", style: "Minimal", pri: "blue", sec: "silver", shape: "hexagon" },
      { name: "Ether", slogan: "LIQUID STAKING NODEPOOL", ind: "Crypto", style: "Luxury", pri: "gold", sec: "silver", shape: "hexagon" }
    ];

    const results: LogoResult[] = [];
    
    // Duplicate and vary parameters to easily reach 60 high-quality variations
    for (let cycle = 0; cycle < 3; cycle++) {
      mockData.forEach((item, idx) => {
        const uniqueIndex = cycle * mockData.length + idx;
        const config: LogoConfig = {
          businessName: cycle === 0 ? item.name : `${item.name} ${cycle === 1 ? "Labs" : "Group"}`,
          businessSlogan: item.slogan,
          industry: item.ind,
          logoStyle: item.style,
          primaryColor: item.pri,
          secondaryColor: item.sec,
          typography: idx % 3 === 0 ? "modern" : idx % 3 === 1 ? "tech" : "serif",
          iconStyle: "minimal",
          logoShape: item.shape,
          logoSize: 512,
          transparent: false,
          background: cycle % 2 === 0 ? "dark" : "light"
        };

        const variationIndex = uniqueIndex % 4;
        const svg = generateSvgLogo(config, variationIndex);
        
        results.push({
          id: `gallery-logo-${uniqueIndex}`,
          svgContent: svg,
          name: config.businessName,
          slogan: config.businessSlogan,
          style: config.logoStyle,
          industry: config.industry,
          primaryColor: config.primaryColor,
          secondaryColor: config.secondaryColor,
          prompt: `Design a professional ${config.logoStyle.toLowerCase()} logo for "${config.businessName}" in the ${config.industry} sector. Features clean geometric paths on a ${config.background} canvas.`,
          explanation: `Features custom vector node grids balancing primary ${config.primaryColor} gradients to appeal directly to demographics within the ${config.industry} industry.`,
          timestamp: new Date().toISOString()
        });
      });
    }
    
    return results;
  }, []);

  // Filtering
  const filteredLogos = useMemo(() => {
    return galleryLogos.filter((logo) => {
      const matchesSearch = logo.name.toLowerCase().includes(search.toLowerCase()) || 
                            logo.slogan.toLowerCase().includes(search.toLowerCase());
      
      const matchesCategory = selectedCategory === "All" || 
                              logo.industry.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [galleryLogos, search, selectedCategory]);

  const displayedLogos = filteredLogos.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, filteredLogos.length));
    showToast("Loaded more gallery logos.", "info");
  };

  const handleCopyPrompt = (logo: LogoResult) => {
    navigator.clipboard.writeText(logo.prompt);
    setCopiedId(logo.id);
    showToast("Asset prompt copied!", "success");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadSvg = (logo: LogoResult) => {
    const blob = new Blob([logo.svgContent], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${logo.name.toLowerCase()}_gallery.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("SVG Vector Downloaded successfully!", "success");
  };

  const handleLoadInEditorClick = (logo: LogoResult) => {
    const isDark = logo.svgContent.includes('fill="none"') ? false : true;
    
    const config: LogoConfig = {
      businessName: logo.name,
      businessSlogan: logo.slogan,
      industry: logo.industry,
      logoStyle: logo.style,
      primaryColor: logo.primaryColor,
      secondaryColor: logo.secondaryColor,
      typography: "modern",
      iconStyle: "minimal",
      logoShape: logo.svgContent.includes('points="250,95') ? "hexagon" : logo.svgContent.includes('points="250,90') ? "triangle" : logo.svgContent.includes('cx="250" cy="210" r="110"') ? "circle" : "none",
      logoSize: 512,
      transparent: false,
      background: isDark ? "dark" : "light"
    };

    onLoadInEditor(config);
    setActiveDetailLogo(null);
    showToast("Loaded asset parameters inside editor!", "success");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full relative z-10">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <span className="text-xs font-bold font-mono tracking-widest text-indigo-500 uppercase">
          COMMUNITY SHOWCASE
        </span>
        <h1 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white">
          Logo Forge Catalog
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Explore over 50+ beautiful pre-compiled vector logos generated dynamically. Search, filter, or clone parameters into the workspace.
        </p>
      </div>

      {/* Control row */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10 bg-white/40 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-200 dark:border-slate-900 backdrop-blur-sm">
        
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalog terms..."
            className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
          />
        </div>

        {/* Categories scroll panel */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-[11px] font-bold whitespace-nowrap transition-all focus:outline-none ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Grid displaying logos */}
      {displayedLogos.length === 0 ? (
        <div className="text-center py-20 bg-white/35 dark:bg-slate-950/25 rounded-3xl border border-slate-200 dark:border-slate-900">
          <Grid className="w-10 h-10 text-slate-300 mx-auto mb-4" />
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">No matching logos found</h3>
          <p className="text-xs text-slate-500 mt-1">Try resetting search filters or key terms.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedLogos.map((logo) => (
            <div
              key={logo.id}
              className="group rounded-3xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-950 p-5 flex flex-col justify-between hover:shadow-2xl hover:shadow-indigo-500/5 transition-all hover:scale-[1.01]"
            >
              <div>
                {/* SVG render box */}
                <div 
                  className="w-full aspect-square bg-slate-950 rounded-2xl flex items-center justify-center p-4 overflow-hidden shadow-inner relative cursor-pointer"
                  onClick={() => setActiveDetailLogo(logo)}
                  dangerouslySetInnerHTML={{ __html: logo.svgContent }}
                />

                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-500 uppercase bg-indigo-500/10 px-2 py-0.5 rounded-md">
                      {logo.industry}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold font-mono uppercase">
                      Style: {logo.style}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-950 dark:text-white truncate group-hover:text-indigo-500 transition-colors">
                    {logo.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed truncate">
                    {logo.slogan}
                  </p>
                </div>
              </div>

              {/* Action buttons drawer footer */}
              <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <button
                  onClick={() => setActiveDetailLogo(logo)}
                  className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-500 hover:text-indigo-500 hover:bg-indigo-500/10 transition-colors flex items-center space-x-1.5 text-xs font-bold"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Spec</span>
                </button>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handleCopyPrompt(logo)}
                    aria-label="Copy prompt"
                    className="p-2 rounded-xl text-slate-400 hover:text-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                  >
                    {copiedId === logo.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => handleDownloadSvg(logo)}
                    aria-label="Download SVG"
                    className="p-2 rounded-xl text-slate-400 hover:text-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Infinite Scroll loading bottom link trigger */}
      {filteredLogos.length > visibleCount && (
        <div className="mt-16 text-center">
          <button
            onClick={handleLoadMore}
            className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold text-xs"
          >
            <span>Load More Showcase Logos</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Detail Showcase Modal */}
      {activeDetailLogo && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveDetailLogo(null)}
              aria-label="Close details"
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-800 dark:hover:text-white"
            >
              <XIcon />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              
              {/* Left Column: Preview */}
              <div className="aspect-square bg-slate-950 rounded-2xl flex items-center justify-center p-4 overflow-hidden shadow-inner">
                <div 
                  className="w-full h-full"
                  dangerouslySetInnerHTML={{ __html: activeDetailLogo.svgContent }}
                />
              </div>

              {/* Right Column: Spec Specifications */}
              <div className="flex flex-col justify-between space-y-5 text-left">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-500 uppercase bg-indigo-500/10 px-2 py-0.5 rounded-md w-fit block">
                    {activeDetailLogo.industry}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">
                    {activeDetailLogo.name} Spec
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    &ldquo;{activeDetailLogo.slogan}&rdquo;
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">Brand Director Insights</span>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {activeDetailLogo.explanation}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 space-y-1.5">
                  <span className="text-[9px] font-mono font-bold text-slate-400 uppercase">Image Prompt</span>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-mono line-clamp-3">
                    {activeDetailLogo.prompt}
                  </p>
                </div>

                {/* Clone & load in editor buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 dark:border-slate-900">
                  <button
                    onClick={() => handleLoadInEditorClick(activeDetailLogo)}
                    className="py-3 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Load in Editor</span>
                  </button>

                  <button
                    onClick={() => handleDownloadSvg(activeDetailLogo)}
                    className="py-3 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download SVG</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

function XIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}
