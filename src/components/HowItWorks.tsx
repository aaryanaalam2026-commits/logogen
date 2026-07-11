/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Type, 
  Briefcase, 
  Palette, 
  Compass, 
  Sparkles, 
  ChevronRight, 
  ArrowRight 
} from "lucide-react";

interface HowItWorksProps {
  onStart: () => void;
}

export default function HowItWorks({ onStart }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Enter Business Name",
      description: "Type in your startup, company, or brand name, along with an optional business slogan to define the core textual composition of your asset.",
      icon: <Type className="w-5 h-5" />,
      visual: (
        <div className="space-y-3 p-5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-inner w-full max-w-sm">
          <label className="text-[10px] font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase block">Brand Name Input</label>
          <div className="px-4 py-3 rounded-xl bg-white dark:bg-black/40 border border-blue-500 text-sm font-semibold tracking-wide text-slate-800 dark:text-slate-100 animate-pulse">
            SupaCloud Inc.
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-white dark:bg-black/40 border border-slate-200 dark:border-white/5 text-xs text-slate-400">
            NEXT-GEN CLOUD DEPLOYMENTS
          </div>
        </div>
      )
    },
    {
      title: "Choose Industry Focus",
      description: "Select from 16 specialized industry profiles including Technology, Crypto, Dining, Gaming, Fitness or Finance to calibrate custom vector layouts.",
      icon: <Briefcase className="w-5 h-5" />,
      visual: (
        <div className="grid grid-cols-2 gap-3.5 w-full max-w-sm">
          {[
            { name: "Technology", selected: true },
            { name: "Crypto", selected: false },
            { name: "Gaming", selected: false },
            { name: "Restaurant", selected: false },
          ].map((ind, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
                ind.selected
                  ? "border-blue-500 bg-blue-500/10 text-blue-500"
                  : "border-slate-200 dark:border-white/5 text-slate-400"
              }`}
            >
              <span>{ind.name}</span>
              {ind.selected && <span className="w-2 h-2 rounded-full bg-blue-500" />}
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Choose Visual Style",
      description: "Match your vision with a distinct design style—be it ultra-minimal line work, rich double-lined luxury crests, retro emblems, or dark glowing neon.",
      icon: <Compass className="w-5 h-5" />,
      visual: (
        <div className="grid grid-cols-2 gap-3.5 w-full max-w-sm">
          {[
            { name: "Minimal", selected: false },
            { name: "Luxury", selected: true },
            { name: "Neon", selected: false },
            { name: "Modern", selected: false },
          ].map((style, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-between ${
                style.selected
                  ? "border-pink-500 bg-pink-500/10 text-pink-500"
                  : "border-slate-200 dark:border-white/5 text-slate-400"
              }`}
            >
              <span>{style.name}</span>
              {style.selected && <span className="w-2 h-2 rounded-full bg-pink-500" />}
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Choose Color & Palette",
      description: "Opt for corporate blues, luxury gold gradients, retro orange and yellow blocks, neon pinks, or custom multi-stop rainbow gradients.",
      icon: <Palette className="w-5 h-5" />,
      visual: (
        <div className="flex flex-wrap gap-3.5 justify-center w-full max-w-sm">
          {[
            { name: "Blue", hex: "bg-blue-500", selected: false },
            { name: "Purple", hex: "bg-purple-500", selected: false },
            { name: "Gold", hex: "bg-amber-400", selected: true },
            { name: "Rainbow", hex: "bg-gradient-to-r from-cyan-400 via-pink-400 to-yellow-400", selected: false },
          ].map((color, i) => (
            <div
              key={i}
              className={`p-2.5 px-4 rounded-full border text-xs font-bold transition-all flex items-center space-x-2.5 ${
                color.selected
                  ? "border-amber-500 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  : "border-slate-200 dark:border-white/5 text-slate-400"
              }`}
            >
              <div className={`w-3.5 h-3.5 rounded-full ${color.hex}`} />
              <span>{color.name}</span>
            </div>
          ))}
        </div>
      )
    },
    {
      title: "Generate Variations",
      description: "Initiate generation. Our dual engine crafts 4 beautiful vector configurations (Icon Top, Minimal Side, Premium Badge, Monogram Crest) ready for immediate download.",
      icon: <Sparkles className="w-5 h-5" />,
      visual: (
        <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-950 to-indigo-950 border border-blue-500 text-center text-white space-y-4 shadow-xl w-full max-w-sm animate-pulse">
          <Sparkles className="w-8 h-8 text-blue-400 mx-auto" />
          <h4 className="text-sm font-bold">LogoForge Engine Active</h4>
          <p className="text-[10px] text-blue-200 font-mono">Writing SVG Nodes & Embedding Font Glyphs...</p>
          <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full w-[85%]" />
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="bg-slate-100/50 dark:bg-black/30 border-y border-slate-200/50 dark:border-white/5 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase">
            OPERATING CYCLE
          </span>
          <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            Five steps to professional-grade branding. Customize every geometry matrix or let Gemini optimize the composition directly.
          </p>
        </div>

        {/* Wizard Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Step list (Left Column) */}
          <div className="lg:col-span-6 space-y-4">
            {steps.map((step, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className={`w-full text-left p-5 rounded-2xl border transition-all flex items-start space-x-4 focus:outline-none cursor-pointer ${
                  activeStep === i
                    ? "border-blue-500 bg-white dark:bg-white/5 shadow-md scale-[1.01]"
                    : "border-transparent hover:bg-slate-200/50 dark:hover:bg-white/10"
                }`}
              >
                {/* Badge Index */}
                <div className={`p-2.5 rounded-xl shrink-0 transition-all ${
                  activeStep === i 
                    ? "bg-blue-600 text-white" 
                    : "bg-slate-200 dark:bg-white/5 text-slate-500"
                }`}>
                  {step.icon}
                </div>

                {/* Text Description */}
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono tracking-wider uppercase text-blue-500">
                      STEP {i + 1}
                    </span>
                    <ChevronRight className="w-3 h-3 text-slate-400" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  {activeStep === i && (
                    <motion.p 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed pt-2"
                    >
                      {step.description}
                    </motion.p>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Screen Visual (Right Column) */}
          <div className="lg:col-span-6 flex items-center justify-center min-h-[300px] p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0A0B] shadow-xl relative overflow-hidden">
            
            {/* Glowing background halo */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-pink-500/5 dark:from-blue-500/10 dark:to-pink-500/10 rounded-3xl" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full flex justify-center relative z-10"
              >
                {steps[activeStep].visual}
              </motion.div>
            </AnimatePresence>

          </div>

        </div>

        {/* Prompt CTA Section */}
        <div className="mt-20 text-center">
          <button
            onClick={onStart}
            className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white font-bold shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.03] active:scale-[0.97]"
          >
            <span>Launch Brand Workspace</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </section>
  );
}
