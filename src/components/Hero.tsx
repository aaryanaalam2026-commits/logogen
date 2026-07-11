/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, ArrowRight, Layers, ShieldCheck, Zap, Download } from "lucide-react";
import { generateSvgLogo } from "../utils/logoEngine";

interface HeroProps {
  onStartGenerating: () => void;
  onViewGallery: () => void;
}

export default function Hero({ onStartGenerating, onViewGallery }: HeroProps) {
  // Pre-generate a couple of gorgeous live SVG icons
  const techLogoSvg = generateSvgLogo({
    businessName: "Zenix",
    businessSlogan: "QUANT LOGIC",
    industry: "Technology",
    logoStyle: "Neon",
    primaryColor: "blue",
    secondaryColor: "purple",
    typography: "modern",
    iconStyle: "minimal",
    logoShape: "hexagon",
    logoSize: 200,
    transparent: false,
    background: "dark"
  }, 0);

  const luxuryLogoSvg = generateSvgLogo({
    businessName: "Aura",
    businessSlogan: "FINE ATELIER",
    industry: "Fashion",
    logoStyle: "Luxury",
    primaryColor: "gold",
    secondaryColor: "black",
    typography: "serif",
    iconStyle: "classic",
    logoShape: "circle",
    logoSize: 200,
    transparent: false,
    background: "dark"
  }, 3);

  const stats = [
    { value: "50K+", label: "Logos Generated" },
    { value: "10K+", label: "Businesses Served" },
    { value: "99%", label: "Customer Satisfaction" },
  ];

  const features = [
    {
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      title: "Lightning Fast",
      desc: "Produce 4 high-end variations in milliseconds with standard vector formatting."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
      title: "Commercial Rights",
      desc: "Completely royalty-free assets ready for patents, trademarks, and merchandise."
    },
    {
      icon: <Layers className="w-5 h-5 text-indigo-500" />,
      title: "Multi-Format Export",
      desc: "Download high-res transparent PNGs, standard JPGs, or infinitely scalable SVGs."
    },
  ];

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24 overflow-hidden">
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Column: Premium Pitch */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          {/* Tagline pill */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold tracking-wider uppercase animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>New: Gemini 1.5 & 2.0 Powered Engine</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-black tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Generate{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-white">
              Professional
            </span>{" "}
            AI Logos.
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
            Create premium, trademark-ready brand identities instantly. Zero generic templates, zero design skills required. Scalable vectors tailored explicitly to your brand core.
          </p>

          {/* Action Callouts */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onStartGenerating}
              className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-base shadow-2xl shadow-blue-600/40 hover:scale-[1.03] active:scale-[0.97] transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <span>Start Generating</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={onViewGallery}
              className="px-8 py-4 rounded-full border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-800 dark:text-white font-bold text-base hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2 backdrop-blur-sm cursor-pointer"
            >
              <span>View Showcase</span>
            </button>
          </div>

          {/* Trusted Badges */}
          <div className="pt-6 border-t border-slate-200/50 dark:border-white/5">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-4">
              TRUSTED BY DESIGN-LED STARTUPS AT
            </span>
            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-black text-slate-400 dark:text-slate-600">
              <span className="hover:text-slate-950 dark:hover:text-white transition-colors tracking-tighter">STRIPE</span>
              <span className="hover:text-slate-950 dark:hover:text-white transition-colors tracking-tighter">VERCEL</span>
              <span className="hover:text-slate-950 dark:hover:text-white transition-colors tracking-tighter">LINEAR</span>
              <span className="hover:text-slate-950 dark:hover:text-white transition-colors tracking-tighter">FRAMER</span>
              <span className="hover:text-slate-950 dark:hover:text-white transition-colors tracking-tighter">OPENAI</span>
            </div>
          </div>

        </div>

        {/* Right Column: Dynamic SVG Mockups & Aurora Stack */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          
          {/* Radial glowing orb backer */}
          <div className="absolute w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[80px]" />

          {/* Isometric Floating Card Presentation */}
          <div className="relative w-full max-w-sm space-y-6">
            
            {/* Card 1: Tech Logo */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.05, rotate: -2 }}
              className="p-6 rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-black/40 backdrop-blur-md shadow-xl relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-4 right-4 flex items-center space-x-1.5 bg-indigo-500/10 text-indigo-500 text-[10px] font-mono px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" />
                <span>AI BUILD</span>
              </div>
              
              {/* Actual live SVG preview */}
              <div 
                className="w-full aspect-square max-w-[150px] mx-auto rounded-2xl overflow-hidden shadow-inner bg-slate-950 p-2"
                dangerouslySetInnerHTML={{ __html: techLogoSvg }}
              />

              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">Zenix Tech</span>
                  <p className="text-[10px] text-slate-500">Hexagonal Circuit Frame</p>
                </div>
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-indigo-500 transition-all">
                  <Download className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>

            {/* Card 2: Luxury Fashion Logo */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="p-6 rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-black/40 backdrop-blur-md shadow-xl relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute top-4 right-4 flex items-center space-x-1.5 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500 text-[10px] font-mono px-2 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3" />
                <span>LUXURY STYLE</span>
              </div>

              {/* Actual live SVG preview */}
              <div 
                className="w-full aspect-square max-w-[150px] mx-auto rounded-2xl overflow-hidden shadow-inner bg-slate-950 p-2"
                dangerouslySetInnerHTML={{ __html: luxuryLogoSvg }}
              />

              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white">Aura Monogram</span>
                  <p className="text-[10px] text-slate-500">Shield Crest / Serif</p>
                </div>
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-indigo-500 transition-all">
                  <Download className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>

          </div>

        </div>

      </div>

      {/* Stats Counter Row */}
      <div className="max-w-7xl mx-auto w-full mt-24 pt-12 border-t border-slate-200/60 dark:border-white/5 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center sm:text-left space-y-1">
              <h2 className="text-4xl sm:text-5xl font-sans font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-white">
                {stat.value}
              </h2>
              <p className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Three Feature Highlight Grid */}
      <div className="max-w-7xl mx-auto w-full mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {features.map((feat, i) => (
          <div 
            key={i}
            className="p-6 rounded-2xl border border-slate-150 dark:border-white/5 bg-white/40 dark:bg-black/40 backdrop-blur-sm shadow-sm space-y-3 hover:shadow-md transition-all group"
          >
            <div className="p-3 w-fit rounded-xl bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 group-hover:scale-105 transition-transform">
              {feat.icon}
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {feat.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {feat.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}
