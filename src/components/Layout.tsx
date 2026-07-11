/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useTheme } from "./ThemeContext";
import { 
  Sparkles, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Github, 
  Twitter, 
  ArrowUp, 
  Check, 
  Mail, 
  ExternalLink,
  CreditCard
} from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  showToast: (message: string, type?: "success" | "info" | "error") => void;
}

export default function Layout({ children, activeTab, setActiveTab, showToast }: LayoutProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showCookieConsent, setShowCookieConsent] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Nav items list
  const navItems = [
    { id: "home", label: "Home" },
    { id: "generator", label: "AI Generator" },
    { id: "gallery", label: "Logo Gallery" },
    { id: "templates", label: "Templates" },
    { id: "pricing", label: "Pricing" },
    { id: "blog", label: "Blog" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) {
      showToast("Please enter a valid email address.", "error");
      return;
    }
    setSubscribed(true);
    setNewsletterEmail("");
    showToast("Successfully subscribed to the newsletter!", "success");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020203] text-slate-900 dark:text-slate-100 transition-colors duration-300 flex flex-col font-sans relative">
      
      {/* Top Banner / Announcement */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white text-xs py-2 px-4 text-center font-medium relative z-50 tracking-wider border-b border-white/5">
        <span>⚡ GENERATE LOGOS POWERED BY GEMINI 3.5 FLASH • UNLIMITED FREE EXPORTS SVG & PNG ⚡</span>
      </div>

      {/* Main Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-white/5 bg-white/70 dark:bg-black/20 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button 
            onClick={() => setActiveTab("home")} 
            className="flex items-center space-x-2.5 focus:outline-none group text-left"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-400 text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4.5 h-4.5" />
              <div className="absolute inset-0 rounded-lg bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
            </div>
            <div>
              <span className="font-sans font-extrabold text-lg tracking-tight text-slate-950 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-white dark:to-slate-300 block leading-none">
                LogoForge<span className="text-indigo-500 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-blue-400 dark:to-indigo-400 font-black">.AI</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-slate-500 block leading-none uppercase mt-0.5">
                Brand Core
              </span>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all focus:outline-none ${
                  activeTab === item.id 
                    ? "bg-slate-100 dark:bg-white/10 text-indigo-600 dark:text-white font-semibold shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Actions & Utilities */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Billing Ledger Button */}
            <button
              onClick={() => setActiveTab("billing")}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all focus:outline-none cursor-pointer ${
                activeTab === "billing"
                  ? "border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10"
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Billing</span>
            </button>

            {/* Theme Selector */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 focus:outline-none transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Launch App Button */}
            <button
              onClick={() => setActiveTab("generator")}
              className="px-5 py-2.5 rounded-full text-sm font-semibold bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-black shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              Generate Logo
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-24 z-50 bg-white dark:bg-slate-950 lg:hidden flex flex-col p-6 animate-fade-in border-b border-slate-200 dark:border-slate-900 shadow-2xl h-[calc(100vh-6rem)] overflow-y-auto">
          <div className="flex flex-col space-y-2 flex-grow">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                  activeTab === item.id
                    ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Custom Mobile Billing option */}
            <button
              onClick={() => {
                setActiveTab("billing");
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-3.5 rounded-xl text-base font-medium transition-colors flex items-center space-x-2.5 ${
                activeTab === "billing"
                  ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
              }`}
            >
              <CreditCard className="w-5 h-5 text-indigo-500" />
              <span>Billing &amp; Subscriptions</span>
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-900 space-y-4">
            <button
              onClick={() => {
                setActiveTab("generator");
                setMobileMenuOpen(false);
              }}
              className="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-center block shadow-lg shadow-indigo-600/20"
            >
              Launch AI Generator
            </button>
          </div>
        </div>
      )}

      {/* Main Page Workspace Container */}
      <main className="flex-grow flex flex-col relative z-10">
        {children}
      </main>

      {/* Modern High-End Footer */}
      <footer className="bg-white dark:bg-[#020203] border-t border-slate-200/80 dark:border-white/5 transition-all z-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-16">
            
            {/* Column 1: Brand Pitch */}
            <div className="lg:col-span-2 space-y-5">
              <div className="flex items-center space-x-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <span className="font-sans font-extrabold text-base tracking-tight text-slate-950 dark:text-white">
                  LogoForge<span className="text-indigo-500">.AI</span>
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                Empowering founders, creators, and developers to brand their next big idea with pristine vectors generated in seconds by state-of-the-art AI.
              </p>
              
              {/* Social Channels */}
              <div className="flex items-center space-x-3 pt-2">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="Github link" 
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-indigo-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="Twitter link" 
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-indigo-500 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <span className="text-xs text-slate-400 dark:text-slate-600 font-mono">@LogoForgeAI</span>
              </div>
            </div>

            {/* Column 2: Product Capabilities */}
            <div>
              <h3 className="text-xs font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase font-bold mb-4">
                Core Engine
              </h3>
              <ul className="space-y-2.5 text-sm font-medium">
                <li>
                  <button onClick={() => setActiveTab("generator")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    AI Generator
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab("templates")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    Starting Presets
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab("gallery")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    Logo Catalog
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab("pricing")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    SaaS Pricing
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Resources / Info */}
            <div>
              <h3 className="text-xs font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase font-bold mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm font-medium">
                <li>
                  <button onClick={() => setActiveTab("about")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab("blog")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    Branding Blog
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab("contact")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    Contact Sales
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab("privacy")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button onClick={() => setActiveTab("terms")} className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition-colors">
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono tracking-widest text-slate-400 dark:text-slate-500 uppercase font-bold mb-4">
                Newsletter
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Stay updated on design tips, branding trends, and feature releases.
              </p>
              
              {subscribed ? (
                <div className="flex items-center space-x-2 text-emerald-500 text-xs font-medium bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Subscribed successfully!</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col space-y-2">
                  <div className="relative">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-4 py-2.5 pr-10 text-xs rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-slate-900 dark:text-white"
                    />
                    <button 
                      type="submit"
                      aria-label="Subscribe newsletter"
                      className="absolute right-2.5 top-2.5 text-slate-400 hover:text-indigo-500 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-slate-200/60 dark:border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-500 gap-4">
            <span>© 2026 LogoForge AI Inc. Designed for elite creators.</span>
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <span>Vercel Optimized</span>
                <ExternalLink className="w-3 h-3" />
              </span>
              <span>•</span>
              <span>All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Back To Top Floating Action Icon */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 p-3 rounded-full bg-indigo-600 dark:bg-indigo-500 text-white shadow-xl shadow-indigo-600/30 hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all z-30 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 stroke-[3px]" />
        </button>
      )}

      {/* Cookie & Telemetry Consent Glass Banner */}
      {showCookieConsent && (
        <div className="fixed bottom-6 left-6 max-w-sm w-[calc(100vw-3rem)] p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-black/80 backdrop-blur-lg shadow-2xl z-30 animate-slide-up flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-950 dark:text-white">Cookie Consent</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                We use cookies and telemetry metrics to optimize logo rendering speeds and analyze brand-generation performance.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 text-[10px] font-bold">
            <button 
              onClick={() => setShowCookieConsent(false)}
              className="px-3 py-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
            >
              Declined
            </button>
            <button 
              onClick={() => {
                setShowCookieConsent(false);
                showToast("Cookies and performance tracking enabled.", "success");
              }}
              className="px-4 py-1.5 rounded-lg bg-slate-950 dark:bg-white text-white dark:text-slate-950 transition-colors hover:scale-105"
            >
              Accept Cookies
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
