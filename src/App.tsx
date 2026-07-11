/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ThemeProvider } from "./components/ThemeContext";
import Layout from "./components/Layout";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Generator from "./components/Generator";
import ResultSection from "./components/ResultSection";
import TemplatesList from "./components/TemplatesList";
import LogoGallery from "./components/LogoGallery";
import Pricing from "./components/Pricing";
import BlogSection from "./components/BlogSection";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FAQSection";
import LegalPages from "./components/LegalPages";
import Page404 from "./components/Page404";
import SubscriptionPortal from "./components/SubscriptionPortal";
import { LogoConfig, LogoResult, LogoTemplate } from "./types";
import { Wallet, X, ChevronRight, Check } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [results, setResults] = useState<LogoResult[]>([]);
  const [brandExplanation, setBrandExplanation] = useState<string>("");
  const [enhancedPrompt, setEnhancedPrompt] = useState<string>("");
  const [selectedConfig, setSelectedConfig] = useState<LogoConfig | undefined>(undefined);
  
  // Custom Toast State Managed within Layout
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);

  // Nepalese Gateway States
  const [showGatewayModal, setShowGatewayModal] = useState<boolean>(false);
  const [selectedTier, setSelectedTier] = useState<string>("Pro Core");
  const [selectedCycle, setSelectedCycle] = useState<"monthly" | "yearly">("yearly");
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);

  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleSelectTemplate = (template: LogoTemplate) => {
    setSelectedConfig(template.config);
    setResults([]); // Clear previous variations to show fresh editor
    setActiveTab("generator");
    showToast(`Loaded ${template.name} starting preset!`, "success");
  };

  const handleLoadInEditor = (config: LogoConfig) => {
    setSelectedConfig(config);
    setResults([]); // Clear previous variations
    setActiveTab("generator");
    showToast("Loaded catalog spec inside Brand Config editor!", "success");
  };

  const handleGenerationComplete = (newResults: LogoResult[], explanation: string, prompt: string) => {
    setResults(newResults);
    setBrandExplanation(explanation);
    setEnhancedPrompt(prompt);
  };

  const handleSelectPricingTier = (tier: string, cycle: "monthly" | "yearly") => {
    setSelectedTier(tier);
    setSelectedCycle(cycle);
    setShowGatewayModal(true);
  };

  const handleProceedToPayment = async (provider: "eSewa" | "Khalti" | "IME Pay") => {
    try {
      setIsProcessingPayment(true);
      showToast(`Processing simulated sandbox payment via ${provider}...`, "info");
      
      const amount = selectedTier === "Starter" 
        ? (selectedCycle === "yearly" ? 19200 : 2000) 
        : selectedTier === "Pro Core" 
          ? (selectedCycle === "yearly" ? 48000 : 5000) 
          : (selectedCycle === "yearly" ? 120000 : 12000);

      // 1. Update subscription info directly on the backend
      const updateRes = await fetch("/api/payment/update-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName: selectedTier,
          status: "active",
          billingCycle: selectedCycle,
          price: amount,
          cancelAtPeriodEnd: false,
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          paymentMethod: { provider, walletId: "98********" }
        })
      });

      // 2. Record invoice on the backend
      await fetch("/api/payment/add-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amount,
          plan: `${selectedTier} Plan (${selectedCycle === "yearly" ? "Billed Yearly" : "Billed Monthly"})`,
          status: "Paid",
          provider: provider
        })
      });

      if (updateRes.ok) {
        showToast(`Checkout Success! Welcome to LogoForge ${selectedTier} plan.`, "success");
        setActiveTab("billing");
      } else {
        showToast("Error updating subscription in sandbox mode.", "error");
      }
    } catch (e) {
      console.error(e);
      showToast("Sandbox payment pipeline error.", "error");
    } finally {
      setIsProcessingPayment(false);
      setShowGatewayModal(false);
    }
  };

  const handleNewsletterSubscribe = (email: string) => {
    showToast(`Subscribed ${email} to weekly brand design insights!`, "success");
  };

  // View router selection mapping
  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <>
            <Hero 
              onStartGenerating={() => {
                setSelectedConfig(undefined);
                setResults([]);
                setActiveTab("generator");
              }} 
              onViewGallery={() => {
                setActiveTab("gallery");
              }}
            />
            <HowItWorks onStart={() => {
              setSelectedConfig(undefined);
              setResults([]);
              setActiveTab("generator");
            }} />
          </>
        );

      case "generator":
        if (results.length > 0) {
          return (
            <ResultSection
              results={results}
              brandExplanation={brandExplanation}
              enhancedPrompt={enhancedPrompt}
              onEditAgain={() => {
                // Clear results so we drop back into the editor
                setResults([]);
              }}
              onRegenerate={() => {
                showToast("Regenerating variations, please hold...", "info");
                // Resetting results slightly triggers generation again
                setResults([]);
              }}
              showToast={showToast}
            />
          );
        }
        return (
          <Generator
            initialConfig={selectedConfig}
            onGenerationComplete={handleGenerationComplete}
            showToast={showToast}
          />
        );

      case "templates":
        return (
          <TemplatesList onSelectTemplate={handleSelectTemplate} />
        );

      case "gallery":
        return (
          <LogoGallery onLoadInEditor={handleLoadInEditor} showToast={showToast} />
        );

      case "pricing":
        return (
          <Pricing onSelectTier={handleSelectPricingTier} showToast={showToast} />
        );

      case "billing":
        return (
          <SubscriptionPortal setActiveTab={setActiveTab} showToast={showToast} />
        );

      case "blog":
        return (
          <BlogSection showToast={showToast} />
        );

      case "about":
        return (
          <AboutSection />
        );

      case "contact":
        return (
          <ContactSection showToast={showToast} />
        );

      case "faq":
        return (
          <FAQSection />
        );

      case "privacy":
      case "terms":
        return (
          <LegalPages />
        );

      case "404":
      default:
        return (
          <Page404 onBackToHome={() => setActiveTab("home")} />
        );
    }
  };

  return (
    <ThemeProvider>
      <Layout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        showToast={showToast}
      >
        {renderContent()}
      </Layout>

      {/* Nepalese Payment Gateway Selector Modal */}
      {showGatewayModal && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/10 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-scale-in text-left">
            {/* Close button */}
            <button 
              onClick={() => setShowGatewayModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-slate-600 dark:hover:text-white animate-transition"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Title / Info */}
            <div className="mb-6 space-y-1">
              <span className="text-[10px] font-mono font-bold text-blue-500 uppercase tracking-widest block font-bold">SECURE NEPAL GATEWAY</span>
              <h3 className="text-lg font-black text-slate-900 dark:text-white font-sans">Select Payment Wallet</h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                Choose your preferred Nepalese payment method to subscribe to <span className="font-bold text-slate-700 dark:text-slate-200">{selectedTier}</span> ({selectedCycle}).
              </p>
            </div>

            {/* Bill Summary Capsule */}
            <div className="bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 p-4 rounded-2xl mb-6 flex justify-between items-center text-xs font-medium">
              <div>
                <div className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wide">Selected License Plan</div>
                <div className="text-slate-900 dark:text-white font-black mt-0.5">{selectedTier} Tier</div>
              </div>
              <div className="text-right">
                <div className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wide">Total Payable Amount</div>
                <div className="text-blue-500 font-extrabold text-sm mt-0.5">
                  Rs. {((selectedTier === "Starter" ? (selectedCycle === "yearly" ? 19200 : 2000) : selectedTier === "Pro Core" ? (selectedCycle === "yearly" ? 48000 : 5000) : (selectedCycle === "yearly" ? 120000 : 12000))).toLocaleString()} NPR
                </div>
              </div>
            </div>

            {/* Providers List */}
            <div className="space-y-3">
              {/* eSewa Option */}
              <button
                onClick={() => handleProceedToPayment("eSewa")}
                disabled={isProcessingPayment}
                className="w-full p-4 rounded-2xl border border-emerald-500/10 hover:border-emerald-500/35 bg-emerald-500/5 hover:bg-emerald-500/[0.08] transition-all flex items-center justify-between group cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#60bb46] flex items-center justify-center font-black text-white text-xs tracking-wider shadow-sm shrink-0 font-bold">
                    eSewa
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">eSewa Mobile Wallet</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Instant transfer & secure digital receipts</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-emerald-500 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Khalti Option */}
              <button
                onClick={() => handleProceedToPayment("Khalti")}
                disabled={isProcessingPayment}
                className="w-full p-4 rounded-2xl border border-[#5c2d91]/10 hover:border-[#5c2d91]/35 bg-[#5c2d91]/5 hover:bg-[#5c2d91]/[0.08] transition-all flex items-center justify-between group cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#5c2d91] flex items-center justify-center font-black text-white text-[10px] tracking-wide shadow-sm shrink-0 font-bold">
                    Khalti
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">Khalti Portal</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Mobile OTP & internet banking checkout</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#5c2d91] group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* IME Pay Option */}
              <button
                onClick={() => handleProceedToPayment("IME Pay")}
                disabled={isProcessingPayment}
                className="w-full p-4 rounded-2xl border border-[#ed1c24]/10 hover:border-[#ed1c24]/35 bg-[#ed1c24]/5 hover:bg-[#ed1c24]/[0.08] transition-all flex items-center justify-between group cursor-pointer disabled:opacity-50"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#ed1c24] flex items-center justify-center font-black text-white text-[10px] tracking-wide shadow-sm shrink-0 font-bold">
                    IME
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200">IME Pay Transfer</h4>
                    <p className="text-[10px] text-slate-400 font-medium">Fast checkouts via official IME Pay channels</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#ed1c24] group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Disclaimer */}
            <div className="mt-6 text-[10px] text-slate-400 font-medium text-center border-t border-slate-100 dark:border-white/5 pt-4">
              Authorized & regulated under guidelines of <span className="font-bold">Nepal Rastra Bank</span>.
            </div>
          </div>
        </div>
      )}

      {/* Visual Toast notification bubble */}
      {toast && (
        <div className={`fixed top-20 right-6 p-4 rounded-xl border shadow-2xl z-50 transition-all flex items-center space-x-2 text-xs font-extrabold ${
          toast.type === "success" 
            ? "border-emerald-500 bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400"
            : toast.type === "error"
            ? "border-rose-500 bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400"
            : "border-indigo-500 bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400"
        }`}>
          <span>{toast.message}</span>
        </div>
      )}
    </ThemeProvider>
  );
}
