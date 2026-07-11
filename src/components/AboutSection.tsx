/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, Milestone, Heart, Target, Star, Eye } from "lucide-react";

export default function AboutSection() {
  const [activeMilestone, setActiveMilestone] = useState(2);

  const milestones = [
    {
      year: "2024",
      title: "Founding Concept",
      description: "LogoForge began as a vector-path drawing project at an academic design incubator to prove dynamic XML SVG creation."
    },
    {
      year: "2025",
      title: "Pre-Seed Calibration",
      description: "Raised $1.2M in pre-seed backing to train custom neural networks to optimize typography alignment and geometric weight balances."
    },
    {
      year: "2026",
      title: "V1 Public Release",
      description: "Launched the web applet with full server-side Gemini API support, registering over 100,000 corporate branding downloads in 60 days."
    }
  ];

  const team = [
    {
      name: "Jean-Luc Picard",
      role: "Co-Founder & Chief Designer",
      bio: "Former design director at luxury branding boutiques in Paris. Obsessed with perfect typographic balance and modern minimalist emblems.",
      initials: "JP"
    },
    {
      name: "Sarek of Vulcan",
      role: "Co-Founder & Lead Engineer",
      bio: "Full-stack engineer specializing in procedural graphic rendering and SVG mathematical path optimization. Believes logos are pure logic.",
      initials: "SV"
    },
    {
      name: "T'Pol Trev",
      role: "Principal Product Director",
      bio: "Branding growth specialist scaling developer products from early concept to million-user developer ecosystems.",
      initials: "TT"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full relative z-10">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
        <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase">
          CORPORATE PROFILE
        </span>
        <h1 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white">
          Our Brand Mission
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Democratizing professional-grade corporate identity assets. Combining beautiful vector geometry with artificial intelligence.
        </p>
      </div>

      {/* Grid: Vision & Core Philosophy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 text-left">
        <div className="space-y-6">
          <div className="flex items-center space-x-2 text-blue-500">
            <Eye className="w-5 h-5 animate-pulse" />
            <h2 className="text-sm font-mono font-bold uppercase tracking-wider">Visionary Design Core</h2>
          </div>
          
          <h3 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            We believe branding should scale infinitely without visual compromise.
          </h3>

          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            Standard logo generators copy from a pool of dusty flat files, leaving your startup with a generic icon shared by thousands of other companies. Our dual-engine procedurally compiles individual node paths from scratch, drawing custom lines and letters specifically for your business name.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="space-y-2">
              <div className="flex items-center space-x-1.5 text-blue-600 dark:text-blue-400 font-bold">
                <Target className="w-4 h-4" />
                <span className="text-xs font-bold">Absolute Logic</span>
              </div>
              <p className="text-xs text-slate-400">XML nodes generated procedurally with perfect mathematical scaling offsets.</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-1.5 text-indigo-600 dark:text-indigo-400 font-bold">
                <Star className="w-4 h-4" />
                <span className="text-xs font-bold">Artistic Balance</span>
              </div>
              <p className="text-xs text-slate-400">Typography styles matched dynamically to align centered and side compositions.</p>
            </div>
          </div>
        </div>

        {/* Decorative Graphic Block */}
        <div className="p-8 rounded-3xl border border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/5 shadow-2xl flex items-center justify-center min-h-[300px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-indigo-500/10" />
          
          <div className="text-center space-y-4 max-w-sm relative z-10">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xl mx-auto">
              <Sparkles className="w-8 h-8 animate-spin" />
            </div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-white">Procedural Vector Generator</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed font-mono">
              COMPILER STATUS: STABLE<br />
              SVG SCHEMAS MOUNTED: 4<br />
              FONT PATH GLYPHS BUILT: LIVE
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Milestone Timeline */}
      <div className="py-12 border-y border-slate-200/50 dark:border-slate-900/50 mb-24">
        <div className="text-center space-y-2 mb-12">
          <div className="flex items-center justify-center space-x-1 text-slate-400">
            <Milestone className="w-4 h-4" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider">Milestone Chronology</span>
          </div>
          <h3 className="text-lg font-black text-slate-950 dark:text-white">Our Journey So Far</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {milestones.map((ms, i) => (
            <button
              key={ms.year}
              onClick={() => setActiveMilestone(i)}
              className={`p-5 rounded-2xl border text-left transition-all focus:outline-none cursor-pointer ${
                activeMilestone === i
                  ? "border-blue-500 bg-white dark:bg-white/5 shadow-md scale-[1.01]"
                  : "border-transparent hover:bg-slate-100/50 dark:hover:bg-white/10"
              }`}
            >
              <div className="flex items-center space-x-2">
                <span className="text-xl font-mono font-black text-blue-500">{ms.year}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              </div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-2">{ms.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1 font-medium">{ms.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Founders & Engineering Team section */}
      <div className="space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase">
            OPERATING DIRECTORS
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">Meet the Founders</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
          {team.map((mem) => (
            <div
              key={mem.name}
              className="rounded-3xl border border-slate-200 dark:border-white/5 bg-white/40 dark:bg-black/30 p-6 flex flex-col justify-between hover:shadow-xl transition-all relative overflow-hidden group hover:border-white/10"
            >
              {/* Profile micro glow overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-2xl pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Visual Initials Avatar */}
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold text-sm">
                  {mem.initials}
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-slate-950 dark:text-white">{mem.name}</h4>
                  <p className="text-[10px] font-mono font-bold text-blue-500 uppercase tracking-widest">{mem.role}</p>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {mem.bio}
                </p>
              </div>

              {/* Decorative detail */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 text-[10px] font-mono text-slate-400 flex items-center space-x-1 relative z-10">
                <Heart className="w-3 h-3 text-pink-500 fill-current" />
                <span>Dedicated to Craft</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
