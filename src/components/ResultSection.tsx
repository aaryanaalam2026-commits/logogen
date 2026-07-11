/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState } from "react";
import { 
  Download, 
  Share2, 
  Heart, 
  Copy, 
  Check, 
  ArrowLeft, 
  Maximize2, 
  RefreshCw, 
  Sparkles, 
  X, 
  Twitter, 
  CheckCircle 
} from "lucide-react";
import { LogoResult } from "../types";

interface ResultSectionProps {
  results: LogoResult[];
  brandExplanation: string;
  enhancedPrompt: string;
  onEditAgain: () => void;
  onRegenerate: () => void;
  showToast: (message: string, type?: "success" | "info" | "error") => void;
}

export default function ResultSection({ 
  results, 
  brandExplanation, 
  enhancedPrompt, 
  onEditAgain, 
  onRegenerate, 
  showToast 
}: ResultSectionProps) {
  const [activeVariationIndex, setActiveVariationIndex] = useState(0);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const activeLogo = results[activeVariationIndex];

  // Variations naming
  const variationNames = [
    "Variation 1: The Balanced Emblem",
    "Variation 2: Modern Side-by-Side",
    "Variation 3: Premium Badge / Crest",
    "Variation 4: Minimal Monogram"
  ];

  const handleToggleFavorite = (logoId: string) => {
    setFavorites((prev) => {
      const isFav = !prev[logoId];
      showToast(isFav ? "Saved to favorites!" : "Removed from favorites.", "info");
      return { ...prev, [logoId]: isFav };
    });
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(enhancedPrompt);
    setCopiedPrompt(true);
    showToast("AI design prompt copied to clipboard!", "success");
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  // Infinitely scalable SVG download
  const handleDownloadSvg = () => {
    try {
      const blob = new Blob([activeLogo.svgContent], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${activeLogo.name.toLowerCase()}_logo_forge.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast("Scalable vector SVG downloaded successfully!", "success");
    } catch (e) {
      console.error(e);
      showToast("Failed to compile SVG download.", "error");
    }
  };

  // Convert SVG to raster PNG or JPG using Canvas API client-side
  const handleDownloadRaster = (format: "png" | "jpg") => {
    try {
      const svgString = activeLogo.svgContent;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      
      if (!ctx) {
        showToast("Rasterization canvas context not supported.", "error");
        return;
      }

      // 1024x1024 ultra high resolution rasterization
      canvas.width = 1024;
      canvas.height = 1024;

      const img = new Image();
      // Safe base64 encoding to prevent XML parsing issues in Safari
      const svgBase64 = btoa(unescape(encodeURIComponent(svgString)));
      img.src = `data:image/svg+xml;base64,${svgBase64}`;

      img.onload = () => {
        // Clear background with white if JPG to prevent transparency artifacts
        if (format === "jpg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, 1024, 1024);
        } else {
          ctx.clearRect(0, 0, 1024, 1024);
        }

        ctx.drawImage(img, 0, 0, 1024, 1024);
        
        const mimeType = format === "png" ? "image/png" : "image/jpeg";
        const fileExt = format === "png" ? "png" : "jpg";
        const dataUrl = canvas.toDataURL(mimeType, 0.95);
        
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = `${activeLogo.name.toLowerCase()}_logo_forge.${fileExt}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(`High-Resolution ${format.toUpperCase()} downloaded successfully!`, "success");
      };

      img.onerror = () => {
        showToast("Error rendering SVG to canvas image.", "error");
      };

    } catch (e) {
      console.error(e);
      showToast("Failed to compile raster download.", "error");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full relative z-10">
      
      {/* Back CTA link header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-900 pb-6 mb-8">
        <button
          onClick={onEditAgain}
          className="inline-flex items-center space-x-2 text-xs font-bold text-slate-500 hover:text-blue-500 transition-colors focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Modify Configuration Parameters</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={onRegenerate}
            className="px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 font-bold transition-all flex items-center space-x-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Re-Compile Variations</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left column: 4 Grid variations and details */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="space-y-2">
            <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase bg-blue-500/10 px-2.5 py-1 rounded-md w-fit block animate-pulse">
              LogoForge Results
            </span>
            <h1 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 dark:text-white leading-tight">
              Selected Identity: {activeLogo.name}
            </h1>
          </div>

          {/* Variations select container */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-400 font-mono block">SELECT VARIATION PROFILE</span>
            <div className="grid grid-cols-2 gap-4">
              {results.map((logo, idx) => (
                <button
                  key={logo.id}
                  onClick={() => setActiveVariationIndex(idx)}
                  className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between aspect-[5/4] ${
                    activeVariationIndex === idx
                      ? "border-blue-500 bg-blue-500/5 shadow-md shadow-blue-500/5 ring-1 ring-blue-500"
                      : "border-slate-200 dark:border-white/10 bg-white/40 dark:bg-white/5 hover:bg-white dark:hover:bg-black/40"
                  }`}
                >
                  <div 
                    className="w-full h-2/3 max-h-[80px] rounded-lg overflow-hidden p-1 bg-slate-950 flex items-center justify-center shadow-inner"
                    dangerouslySetInnerHTML={{ __html: logo.svgContent }}
                  />
                  <div className="text-[10px] font-bold text-slate-400 mt-2 truncate w-full text-center">
                    {variationNames[idx].replace("Variation ", "Var ")}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Gemini AI Brand Director Narrative */}
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-white/5 bg-white/80 dark:bg-black/30 backdrop-blur-md shadow-lg space-y-3">
            <div className="flex items-center space-x-2 text-blue-500">
              <Sparkles className="w-4 h-4" />
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider">Brand Director Insights</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium italic">
              &ldquo;{brandExplanation}&rdquo;
            </p>
          </div>

          {/* Optimized AI design prompt display */}
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200/80 dark:border-white/5 bg-slate-100/50 dark:bg-white/5 shadow-inner space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase">Text-to-Image Design Prompt</span>
              
              <button
                onClick={handleCopyPrompt}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-1 hover:underline focus:outline-none"
              >
                {copiedPrompt ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copiedPrompt ? "Copied" : "Copy Prompt"}</span>
              </button>
            </div>
            
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-mono">
              {enhancedPrompt}
            </p>
          </div>

        </div>

        {/* Right column: Large display canvas with action buttons */}
        <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0A0A0B] shadow-2xl space-y-6 relative overflow-hidden">
          
          {/* Ambient overlay glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] pointer-events-none" />

          {/* Top header rows (Variation index, favorite, fullscreen buttons) */}
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">CURRENT PREVIEW</span>
              <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                {variationNames[activeVariationIndex]}
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setFullscreenOpen(true)}
                aria-label="Fullscreen view"
                className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 focus:outline-none transition-all"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleToggleFavorite(activeLogo.id)}
                aria-label="Add to favorites"
                className={`p-2.5 rounded-xl border transition-all focus:outline-none ${
                  favorites[activeLogo.id]
                    ? "border-red-500 bg-red-500/10 text-red-500"
                    : "border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-400 hover:text-red-500"
                }`}
              >
                <Heart className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>

          {/* Large SVG preview canvas container */}
          <div className="aspect-square w-full rounded-2xl bg-black/60 border border-slate-200 dark:border-white/5 p-6 flex items-center justify-center shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
            
            <div 
              className="w-full h-full max-w-[420px] max-h-[420px] relative z-10"
              dangerouslySetInnerHTML={{ __html: activeLogo.svgContent }}
            />
          </div>

          {/* Action Row: Export & Download controls */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center relative z-10">
            
            <button
              onClick={handleDownloadSvg}
              className="px-4 py-3.5 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:scale-[1.01] transition-all flex items-center justify-center space-x-1.5 cursor-pointer sm:col-span-2 shadow-lg shadow-blue-500/10"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Download Vector (SVG)</span>
            </button>

            <button
              onClick={() => handleDownloadRaster("png")}
              className="px-4 py-3.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>HD PNG</span>
            </button>

            <button
              onClick={() => handleDownloadRaster("jpg")}
              className="px-4 py-3.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>HD JPG</span>
            </button>

          </div>

          {/* Bottom sharing row link */}
          <div className="flex items-center justify-between text-xs font-medium text-slate-400 border-t border-slate-100 dark:border-white/5 pt-4 relative z-10">
            <div className="flex items-center space-x-1 text-emerald-500">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Commercial License Active</span>
            </div>
            
            <button 
              onClick={() => setShareOpen(true)}
              className="text-blue-600 dark:text-blue-400 hover:underline flex items-center space-x-1"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Asset</span>
            </button>
          </div>

        </div>

      </div>

      {/* Fullscreen Overlay Modal */}
      {fullscreenOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-6 sm:p-10">
          <button
            onClick={() => setFullscreenOpen(false)}
            aria-label="Close fullscreen"
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-full max-w-[650px] aspect-square flex items-center justify-center">
            <div 
              className="w-full h-full"
              dangerouslySetInnerHTML={{ __html: activeLogo.svgContent }}
            />
          </div>
        </div>
      )}

      {/* Share Overlay Drawer */}
      {shareOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/10 rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setShareOpen(false)}
              aria-label="Close share panel"
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-800 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-2">
              <h3 className="text-base font-extrabold text-slate-950 dark:text-white">Share Brand Assets</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Distribute your custom generated vectors across team channels or social media feeds.</p>
            </div>

            {/* Sharing layout mockup preview */}
            <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
              <div 
                className="w-16 h-16 shrink-0 bg-slate-950 rounded-xl overflow-hidden p-1 shadow-inner flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: activeLogo.svgContent }}
              />
              <div className="space-y-1 truncate">
                <span className="text-[10px] font-bold font-mono tracking-wider text-blue-500 uppercase">LogoForge asset</span>
                <h4 className="text-xs font-bold text-slate-800 dark:text-white truncate">{activeLogo.name} Identity</h4>
                <p className="text-[10px] text-slate-400 truncate">{activeLogo.slogan || "Brand identity package"}</p>
              </div>
            </div>

            {/* Share action options */}
            <div className="space-y-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  showToast("Share link copied to clipboard!", "success");
                  setShareOpen(false);
                }}
                className="w-full py-3 rounded-xl text-xs font-bold bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:scale-[1.01] transition-transform"
              >
                Copy Link
              </button>

              <button
                onClick={() => {
                  const url = `https://twitter.com/intent/tweet?text=Just generated a premium brand logo for ${activeLogo.name} using @LogoForgeAI! Check it out!`;
                  window.open(url, "_blank");
                  setShareOpen(false);
                }}
                className="w-full py-3 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 flex items-center justify-center space-x-1.5"
              >
                <Twitter className="w-3.5 h-3.5 fill-current text-sky-400" />
                <span>Share to Twitter</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
