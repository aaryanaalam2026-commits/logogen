/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  RotateCcw, 
  Layers, 
  PenTool, 
  Sliders, 
  Palette, 
  HelpCircle 
} from "lucide-react";
import { LogoConfig, LogoResult } from "../types";
import { generateSvgLogo, generateLogoPrompt } from "../utils/logoEngine";

interface GeneratorProps {
  initialConfig?: LogoConfig;
  onGenerationComplete: (results: LogoResult[], brandExplanation: string, enhancedPrompt: string) => void;
  showToast: (message: string, type?: "success" | "info" | "error") => void;
}

const DEFAULT_CONFIG: LogoConfig = {
  businessName: "",
  businessSlogan: "",
  industry: "Technology",
  logoStyle: "Minimal",
  primaryColor: "blue",
  secondaryColor: "purple",
  typography: "modern",
  iconStyle: "minimal",
  logoShape: "circle",
  logoSize: 512,
  transparent: false,
  background: "dark"
};

const INDUSTRIES = [
  "Technology", "Restaurant", "Gaming", "Fitness", "Medical", "Finance", 
  "Education", "Travel", "Crypto", "Fashion", "Construction", "Agency", 
  "Real Estate", "Healthcare", "YouTube", "Personal Brand"
];

const STYLES = [
  "Minimal", "Luxury", "Modern", "Corporate", "Retro", "Elegant", 
  "Gradient", "Neon", "3D", "Monogram", "Lettermark", "Mascot", 
  "Abstract", "Geometric", "Flat", "Premium"
];

const COLORS = [
  { value: "blue", label: "Corporate Blue", colorClass: "bg-blue-600" },
  { value: "purple", label: "Neon Purple", colorClass: "bg-purple-600" },
  { value: "green", label: "Eco Green", colorClass: "bg-emerald-500" },
  { value: "orange", label: "Sunset Orange", colorClass: "bg-orange-500" },
  { value: "red", label: "Crimson Red", colorClass: "bg-rose-500" },
  { value: "black", label: "Matte Black", colorClass: "bg-slate-900" },
  { value: "gold", label: "Champagne Gold", colorClass: "bg-yellow-500" },
  { value: "silver", label: "Platinum Silver", colorClass: "bg-slate-400" },
  { value: "rainbow", label: "Spectrum Rainbow", colorClass: "bg-gradient-to-r from-blue-500 via-pink-500 to-yellow-500" }
];

const FONTS = [
  { value: "modern", label: "Syne / Modern Sans" },
  { value: "tech", label: "Space Grotesk / Tech-Forward" },
  { value: "serif", label: "Cinzel / High-Class Serif" },
  { value: "classic", label: "Inter / Balanced Geometric" },
  { value: "mono", label: "JetBrains Mono / Code Mono" }
];

const SHAPES = [
  { value: "circle", label: "Concentric Halo Circle" },
  { value: "hexagon", label: "Tech-Circuit Hexagon" },
  { value: "triangle", label: "Minimalist Crest Triangle" },
  { value: "square", label: "Rounded Squire Card" },
  { value: "none", label: "No Shape Frame" }
];

export default function Generator({ initialConfig, onGenerationComplete, showToast }: GeneratorProps) {
  const [config, setConfig] = useState<LogoConfig>(initialConfig || DEFAULT_CONFIG);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingMessage, setLoadingMessage] = useState("");

  // Sync with template load when template gets clicked
  useEffect(() => {
    if (initialConfig) {
      setConfig(initialConfig);
    }
  }, [initialConfig]);

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
    showToast("Brand editor configuration reset.", "info");
  };

  const handleFieldChange = (key: keyof LogoConfig, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config.businessName.trim()) {
      showToast("Please enter a valid Business Name.", "error");
      return;
    }

    setLoading(true);
    setProgress(0);

    // Dynamic Loading Sequence steps
    const messages = [
      { prg: 10, text: "Consulting Brand core schemas..." },
      { prg: 25, text: "Reading parameters & layout requirements..." },
      { prg: 45, text: "Initiating Full-Stack server API routes..." },
      { prg: 65, text: "Running Gemini 3.5 Brand Analyst engine..." },
      { prg: 80, text: "Structuring vector path coordinates..." },
      { prg: 95, text: "Embedding Google Font glyph paths..." },
      { prg: 100, text: "Finalizing brand variations!" }
    ];

    let msgIdx = 0;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        
        // Match messaging based on progress thresholds
        const activeMsg = messages.find(m => m.prg >= prev + 2);
        if (activeMsg) {
          setLoadingMessage(activeMsg.text);
        }

        return prev + 2;
      });
    }, 80);

    try {
      // API Post Call to Express secure backend
      const response = await fetch("/api/generate-logo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config)
      });
      
      const serverResult = await response.json();
      
      // Let loading state complete
      setTimeout(() => {
        clearInterval(interval);
        setProgress(100);
        setLoading(false);

        // Calculate 4 distinct variations
        const finalResults: LogoResult[] = Array.from({ length: 4 }).map((_, idx) => {
          const svgContent = generateSvgLogo(config, idx);
          
          return {
            id: `logo-gen-${Date.now()}-${idx}`,
            svgContent: svgContent,
            name: config.businessName,
            slogan: config.businessSlogan,
            style: config.logoStyle,
            industry: config.industry,
            primaryColor: config.primaryColor,
            secondaryColor: config.secondaryColor,
            prompt: serverResult.prompt || generateLogoPrompt(config),
            explanation: serverResult.explanation,
            timestamp: new Date().toISOString()
          };
        });

        // Callback to show complete results
        onGenerationComplete(finalResults, serverResult.explanation, serverResult.prompt);
        showToast("AI logo compilation completed!", "success");
      }, 4200);

    } catch (error: any) {
      console.error(error);
      clearInterval(interval);
      setLoading(false);
      showToast("API sync failed. Using local vector engine backup.", "info");

      // Generate local variations on failure
      const localResults: LogoResult[] = Array.from({ length: 4 }).map((_, idx) => {
        const svgContent = generateSvgLogo(config, idx);
        return {
          id: `logo-gen-${Date.now()}-${idx}`,
          svgContent: svgContent,
          name: config.businessName,
          slogan: config.businessSlogan,
          style: config.logoStyle,
          industry: config.industry,
          primaryColor: config.primaryColor,
          secondaryColor: config.secondaryColor,
          prompt: generateLogoPrompt(config),
          explanation: `Crafted a professional ${config.logoStyle.toLowerCase()} identity based on vector lines, utilizing high contrast ${config.primaryColor} gradients to appeal to the ${config.industry} sector.`,
          timestamp: new Date().toISOString()
        };
      });

      onGenerationComplete(localResults, localResults[0].explanation, localResults[0].prompt);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full">
      
      {/* Visual background decorations */}
      <div className="absolute top-[20%] left-[5%] w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-80 h-80 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative z-10">
        
        {/* Left Side: Brand Configuration Form */}
        <form 
          onSubmit={handleGenerate} 
          className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-[#0A0A0B] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl space-y-6 relative overflow-hidden"
        >
          {/* Glass glow effect inside form card */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/10 blur-[60px] pointer-events-none" />

          {/* Header row */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4 relative z-10">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500">
                <Sparkles className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-slate-950 dark:text-white">Brand Config</h2>
            </div>
            
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold text-slate-400 hover:text-blue-500 flex items-center space-x-1 focus:outline-none transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Configuration</span>
            </button>
          </div>

          <div className="space-y-5 relative z-10">
            
            {/* Step 1: Business name and slogan inputs */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-400">
                <PenTool className="w-3.5 h-3.5 text-blue-500" />
                <span>STEP 1: IDENTITY DETAILS</span>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="businessName" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Business Name <span className="text-blue-500">*</span>
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    required
                    value={config.businessName}
                    onChange={(e) => handleFieldChange("businessName", e.target.value)}
                    placeholder="e.g. Zenix, Boxput, Olio"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="businessSlogan" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Slogan or Subtitle <span className="text-xs text-slate-400">(Optional)</span>
                  </label>
                  <input
                    id="businessSlogan"
                    type="text"
                    value={config.businessSlogan}
                    onChange={(e) => handleFieldChange("businessSlogan", e.target.value)}
                    placeholder="e.g. MODULAR CLOUD LOGIC"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Industry dropdown */}
            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-white/5">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-400">
                <Sliders className="w-3.5 h-3.5 text-blue-500" />
                <span>STEP 2 &amp; 3: INDUSTRY &amp; STYLE</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="industry" className="text-xs font-bold text-slate-700 dark:text-slate-300">Industry Sector</label>
                  <select
                    id="industry"
                    value={config.industry}
                    onChange={(e) => handleFieldChange("industry", e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                  >
                    {INDUSTRIES.map((ind) => (
                       <option key={ind} value={ind} className="bg-slate-50 dark:bg-[#0A0A0B] text-slate-900 dark:text-white">{ind}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="logoStyle" className="text-xs font-bold text-slate-700 dark:text-slate-300">Design Style</label>
                  <select
                    id="logoStyle"
                    value={config.logoStyle}
                    onChange={(e) => handleFieldChange("logoStyle", e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                  >
                    {STYLES.map((style) => (
                      <option key={style} value={style} className="bg-slate-50 dark:bg-[#0A0A0B] text-slate-900 dark:text-white">{style}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Color palette selector */}
            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-white/5">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-400">
                <Palette className="w-3.5 h-3.5 text-blue-500" />
                <span>STEP 4: PALETTE &amp; FONTS</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="primaryColor" className="text-xs font-bold text-slate-700 dark:text-slate-300">Primary Color</label>
                  <select
                    id="primaryColor"
                    value={config.primaryColor}
                    onChange={(e) => handleFieldChange("primaryColor", e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                  >
                    {COLORS.map((col) => (
                      <option key={col.value} value={col.value} className="bg-slate-50 dark:bg-[#0A0A0B] text-slate-900 dark:text-white">{col.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="secondaryColor" className="text-xs font-bold text-slate-700 dark:text-slate-300">Secondary Accent</label>
                  <select
                    id="secondaryColor"
                    value={config.secondaryColor}
                    onChange={(e) => handleFieldChange("secondaryColor", e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                  >
                    {COLORS.map((col) => (
                      <option key={col.value} value={col.value} className="bg-slate-50 dark:bg-[#0A0A0B] text-slate-900 dark:text-white">{col.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="typography" className="text-xs font-bold text-slate-700 dark:text-slate-300">Typography Font</label>
                  <select
                    id="typography"
                    value={config.typography}
                    onChange={(e) => handleFieldChange("typography", e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                  >
                    {FONTS.map((font) => (
                      <option key={font.value} value={font.value} className="bg-slate-50 dark:bg-[#0A0A0B] text-slate-900 dark:text-white">{font.label}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="logoShape" className="text-xs font-bold text-slate-700 dark:text-slate-300">Boundary Shape</label>
                  <select
                    id="logoShape"
                    value={config.logoShape}
                    onChange={(e) => handleFieldChange("logoShape", e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                  >
                    {SHAPES.map((shape) => (
                      <option key={shape.value} value={shape.value} className="bg-slate-50 dark:bg-[#0A0A0B] text-slate-900 dark:text-white">{shape.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Transparency Background toggle */}
            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-white/5">
              <div className="flex items-center justify-between">
                <label htmlFor="transparent" className="text-xs font-bold text-slate-700 dark:text-slate-300">Transparent Background</label>
                <button
                  id="transparent"
                  type="button"
                  onClick={() => handleFieldChange("transparent", !config.transparent)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    config.transparent ? "bg-blue-600" : "bg-slate-200 dark:bg-white/5"
                  }`}
                >
                  <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    config.transparent ? "translate-x-5" : "translate-x-0"
                  }`} />
                </button>
              </div>

               {!config.transparent && (
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Backing Theme</span>
                  <div className="flex items-center space-x-1 border border-slate-150 dark:border-white/5 p-1 rounded-xl bg-slate-50 dark:bg-black/30">
                    <button
                      type="button"
                      onClick={() => handleFieldChange("background", "light")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        config.background === "light" 
                          ? "bg-white text-slate-900 shadow-sm" 
                          : "text-slate-400 hover:text-slate-600"
                      }`}
                    >
                      Light Canvas
                    </button>
                    <button
                      type="button"
                      onClick={() => handleFieldChange("background", "dark")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        config.background === "dark" 
                          ? "bg-[#0A0A0B] text-white shadow-sm border border-white/5" 
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Dark Canvas
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Action Trigger Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center space-x-2.5 transition-all cursor-pointer relative z-10 ${
              loading 
                ? "bg-slate-100 dark:bg-white/5 text-slate-400 border dark:border-white/5" 
                : "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/10 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98]"
            }`}
          >
            <Sparkles className="w-5 h-5 text-white" />
            <span>{loading ? "Generating Brand Asset..." : "Compile AI Logo"}</span>
          </button>
        </form>

        {/* Right Side: Preview Block / Loading States */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center border border-slate-200 dark:border-white/5 bg-white/40 dark:bg-black/30 backdrop-blur-md rounded-3xl p-8 shadow-inner relative overflow-hidden min-h-[450px]">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] pointer-events-none" />

          {loading ? (
            /* Generating / Progress Loading State */
            <div className="text-center space-y-6 w-full max-w-sm relative z-10">
              
              {/* Dynamic pulsing gear */}
              <div className="relative flex items-center justify-center w-20 h-20 bg-gradient-to-tr from-blue-600 to-indigo-400 rounded-3xl text-white shadow-xl shadow-blue-500/20 mx-auto animate-bounce">
                <Sparkles className="w-8 h-8 animate-spin" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-950 dark:text-white animate-pulse">
                  LogoForge Engine Compile
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 h-4 font-mono font-bold tracking-wide">
                  {loadingMessage}
                </p>
              </div>

              {/* Progress percentage bar */}
              <div className="space-y-1.5">
                <div className="w-full bg-slate-200 dark:bg-white/5 rounded-full h-3.5 overflow-hidden shadow-inner border border-slate-300 dark:border-white/10">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-100 ease-out" 
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 font-bold">
                  <span>PROGRESS STATUS</span>
                  <span className="text-blue-500">{progress}%</span>
                </div>
              </div>

            </div>
          ) : (
            /* Static Empty Placeholder State */
            <div className="text-center max-w-sm space-y-6 relative z-10 p-6">
              
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-600 flex items-center justify-center mx-auto border border-slate-150 dark:border-white/10">
                <Layers className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-slate-950 dark:text-white">
                  Awaiting Brand Parameters
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Provide your business name, pick your sectors and trigger the compiler on the left. The compiler generates 4 ready-to-use premium vector assets.
                </p>
              </div>

              {/* Help Tips */}
              <div className="p-4 rounded-2xl bg-slate-100/50 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 text-left space-y-2 text-[11px] text-slate-400 leading-relaxed font-medium">
                <div className="flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <span>Use <b>Templates</b> preset block in the top navigation bar to boot with structured layout seeds.</span>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
