/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { 
  Wallet, 
  Download, 
  ShieldCheck, 
  AlertCircle, 
  Calendar, 
  Zap, 
  Sparkles, 
  Plus, 
  RefreshCw, 
  User, 
  TrendingUp, 
  Printer, 
  Check, 
  HelpCircle,
  Clock,
  ExternalLink,
  ChevronRight,
  Info,
  X
} from "lucide-react";

interface SubscriptionState {
  planName: string;
  status: string;
  billingCycle: "monthly" | "yearly";
  price: number;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
  paymentMethod: { provider: "eSewa" | "Khalti" | "IME Pay"; walletId: string } | null;
  creditsUsed: number;
  creditsLimit: number;
  billingHistory: Array<{
    id: string;
    date: string;
    amount: number;
    status: string;
    invoiceUrl: string;
    plan: string;
    provider: string;
  }>;
}

interface SubscriptionPortalProps {
  setActiveTab: (tab: string) => void;
  showToast: (message: string, type?: "success" | "info" | "error") => void;
}

export default function SubscriptionPortal({ setActiveTab, showToast }: SubscriptionPortalProps) {
  const [subState, setSubState] = useState<SubscriptionState | null>(null);
  const [nepalConfig, setNepalConfig] = useState<{ hasEsewa: boolean; hasKhalti: boolean; hasImePay: boolean; merchantIdEsewa: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdatingSub, setIsUpdatingSub] = useState(false);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);
  
  // Wallet update form fields
  const [walletDetails, setWalletDetails] = useState({
    provider: "eSewa" as "eSewa" | "Khalti" | "IME Pay",
    walletId: ""
  });

  // Fetch subscription state and gateway configurations
  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [subRes, configRes] = await Promise.all([
        fetch("/api/payment/subscription"),
        fetch("/api/payment/config")
      ]);
      
      if (subRes.ok && configRes.ok) {
        const subData = await subRes.json();
        const configData = await configRes.json();
        setSubState(subData);
        setNepalConfig(configData);
      }
    } catch (e) {
      console.error("Error loading subscription data:", e);
      showToast("Failed to connect to payment server.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    // Check URL parameters for billing simulation/success redirects
    const params = new URLSearchParams(window.location.search);
    if (params.get("checkoutSuccess") === "true") {
      showToast("Subscription checkout completed successfully via Nepal Gateway!", "success");
      // Clean up parameters without page reload
      window.history.replaceState({}, document.title, window.location.pathname + "?tab=billing");
    }
    if (params.get("simulateCheckout") === "true") {
      const plan = params.get("plan") || "Pro Core";
      const cycle = params.get("cycle") || "monthly";
      const amount = Number(params.get("amount") || 0);
      const provider = params.get("provider") || "eSewa";
      handleSimulatedCheckout(plan, cycle as "monthly" | "yearly", amount, provider);
      window.history.replaceState({}, document.title, window.location.pathname + "?tab=billing");
    }
  }, []);

  // Sandbox Mode: Simulated checkout confirmation
  const handleSimulatedCheckout = async (plan: string, cycle: "monthly" | "yearly", amount: number, provider: string) => {
    try {
      setIsUpdatingSub(true);
      
      // Update subscription info
      const updateRes = await fetch("/api/payment/update-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName: plan,
          status: "active",
          billingCycle: cycle,
          price: amount,
          cancelAtPeriodEnd: false,
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          paymentMethod: { provider: provider as "eSewa" | "Khalti" | "IME Pay", walletId: "980*******" }
        })
      });

      // Record invoice
      await fetch("/api/payment/add-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amount,
          plan: `${plan} Plan (${cycle === "yearly" ? "Billed Yearly" : "Billed Monthly"})`,
          status: "Paid",
          provider: provider
        })
      });

      if (updateRes.ok) {
        showToast(`Checkout Success: Upgraded to ${plan} with ${provider}!`, "success");
        fetchData();
      }
    } catch (e) {
      console.error(e);
      showToast("Simulation checkout error.", "error");
    } finally {
      setIsUpdatingSub(false);
    }
  };

  // Manage Subscription via real client checkout init
  const handleCheckout = async (planName: string, billingCycle: "monthly" | "yearly", provider: "eSewa" | "Khalti" | "IME Pay") => {
    try {
      setIsUpdatingSub(true);
      showToast(`Processing simulated sandbox payment via ${provider}...`, "info");
      
      const amount = planName === "Starter" 
        ? (billingCycle === "yearly" ? 19200 : 2000) 
        : planName === "Pro Core" 
          ? (billingCycle === "yearly" ? 48000 : 5000) 
          : (billingCycle === "yearly" ? 120000 : 12000);

      // 1. Update subscription info directly
      const updateRes = await fetch("/api/payment/update-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planName: planName,
          status: "active",
          billingCycle: billingCycle,
          price: amount,
          cancelAtPeriodEnd: false,
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          paymentMethod: { provider, walletId: "98********" }
        })
      });

      // 2. Record invoice
      await fetch("/api/payment/add-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amount,
          plan: `${planName} Plan (${billingCycle === "yearly" ? "Billed Yearly" : "Billed Monthly"})`,
          status: "Paid",
          provider: provider
        })
      });

      if (updateRes.ok) {
        showToast(`Checkout Success! Welcome to LogoForge ${planName} plan.`, "success");
        fetchData();
      } else {
        showToast("Error updating subscription in sandbox mode.", "error");
      }
    } catch (e) {
      console.error(e);
      showToast("Sandbox payment pipeline error.", "error");
    } finally {
      setIsUpdatingSub(false);
    }
  };

  // Simulated: Direct Cancel Subscription
  const handleCancelSubscription = async () => {
    if (!subState) return;
    const confirmCancel = window.confirm(
      `Are you sure you want to cancel your ${subState.planName} subscription? You will lose access to premium design modules at the end of your billing cycle.`
    );
    if (!confirmCancel) return;

    try {
      setIsUpdatingSub(true);
      const res = await fetch("/api/payment/update-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cancelAtPeriodEnd: true })
      });
      if (res.ok) {
        showToast("Your subscription will cancel at the end of the current billing cycle.", "info");
        fetchData();
      }
    } catch (e) {
      showToast("Cancellation failed.", "error");
    } finally {
      setIsUpdatingSub(false);
    }
  };

  // Simulated: Direct Reactivate Subscription
  const handleReactivateSubscription = async () => {
    try {
      setIsUpdatingSub(true);
      const res = await fetch("/api/payment/update-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cancelAtPeriodEnd: false })
      });
      if (res.ok) {
        showToast("Subscription reactivated successfully!", "success");
        fetchData();
      }
    } catch (e) {
      showToast("Reactivation failed.", "error");
    } finally {
      setIsUpdatingSub(false);
    }
  };

  // Simulated: Update Wallet ID details on server
  const handleWalletUpdateSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!walletDetails.walletId || walletDetails.walletId.length < 10) {
      showToast("Please enter a valid Nepalese Wallet ID (mobile number).", "error");
      return;
    }

    try {
      const res = await fetch("/api/payment/update-payment-method", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: walletDetails.provider, walletId: walletDetails.walletId })
      });

      if (res.ok) {
        showToast(`Securely updated primary wallet details: ${walletDetails.provider} ID (${walletDetails.walletId})!`, "success");
        setShowWalletModal(false);
        fetchData();
      }
    } catch (e) {
      showToast("Wallet update failed.", "error");
    }
  };

  // Simulated: Reset user subscription to free standard tier
  const handleResetToFree = async () => {
    try {
      setIsUpdatingSub(true);
      const res = await fetch("/api/payment/reset", { method: "POST" });
      if (res.ok) {
        showToast("Reset workspace account back to standard Free tier.", "info");
        fetchData();
      }
    } catch (e) {
      showToast("Reset failed.", "error");
    } finally {
      setIsUpdatingSub(false);
    }
  };

  // Simulated: Inject dummy invoice for billing testing
  const handleAddDummyInvoice = async (amount: number, planName: string, provider: string) => {
    try {
      const res = await fetch("/api/payment/add-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, plan: planName, status: "Paid", provider })
      });
      if (res.ok) {
        showToast(`Injected Rs. ${amount.toLocaleString()} billing receipt via ${provider}!`, "success");
        fetchData();
      }
    } catch (e) {
      showToast("Failed to append receipt.", "error");
    }
  };

  // Simulated: Add some usage credits
  const handleIncrementCredits = async () => {
    if (!subState) return;
    try {
      const updatedUsed = Math.max(0, subState.creditsUsed - 10);
      const res = await fetch("/api/payment/update-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ creditsUsed: updatedUsed })
      });
      if (res.ok) {
        showToast("Refreshed +10 design rendering credits in sandbox!", "success");
        fetchData();
      }
    } catch (e) {
      showToast("Failed to change credits.", "error");
    }
  };

  if (isLoading) {
    return (
      <div className="flex-grow flex flex-col justify-center items-center py-24 space-y-4">
        <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />
        <p className="text-xs font-mono text-slate-400">Loading Billing Node & Syncing Nepal Payment Gateway State...</p>
      </div>
    );
  }

  const currentPlan = subState?.planName || "Free";
  const planStatus = subState?.status || "active";
  const creditsUsed = subState?.creditsUsed || 0;
  const creditsLimit = subState?.creditsLimit || 5;
  const cancelAtEnd = subState?.cancelAtPeriodEnd || false;
  const billingCycle = subState?.billingCycle || "monthly";
  const planPrice = subState?.price || 0;

  // Calculate usage percentage
  const usagePercentage = Math.min(100, (creditsUsed / creditsLimit) * 100);

  const hasAnyKey = nepalConfig?.hasEsewa || nepalConfig?.hasKhalti || nepalConfig?.hasImePay;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full relative z-10 text-left">
      
      {/* Background Decorative Element */}
      <div className="absolute top-[20%] right-[-10%] w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Page Header */}
      <div className="border-b border-slate-200 dark:border-white/5 pb-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase block font-bold">
            SUBSCRIPTION LEDGER
          </span>
          <h1 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 dark:text-white mt-1 font-bold">
            NPR Billing &amp; License Settings
          </h1>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-xl">
            Manage your vector license subscriptions in Nepalese Rupees (NPR), update wallet IDs, view generated eSewa/Khalti digital receipts, and trace API rendering credits.
          </p>
        </div>

        {/* User Account Capsule */}
        <div className="flex items-center space-x-3 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 p-3 rounded-2xl md:self-end">
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-500 flex items-center justify-center font-bold text-sm shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block font-bold">Logged In As</div>
            <div className="text-xs font-bold text-slate-800 dark:text-white">aaryanaalam2026@gmail.com</div>
          </div>
        </div>
      </div>

      {/* Simulator Quick Tools (Visible if Simulated Sandbox Mode) */}
      {(!hasAnyKey) && (
        <div className="mb-8 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/5 blur-xl pointer-events-none" />
          <div className="flex items-start gap-3 relative z-10">
            <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-left">
              <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Nepal Payment Sandbox Mode Active</h4>
              <p className="text-[10px] text-emerald-600/85 dark:text-emerald-400/80 leading-relaxed font-medium">
                Using backend simulated mode. Provide <code className="px-1.5 py-0.5 bg-emerald-500/10 rounded font-mono text-[9px]">ESEWA_SECRET_KEY</code> or <code className="px-1.5 py-0.5 bg-emerald-500/10 rounded font-mono text-[9px]">KHALTI_SECRET_KEY</code> to enable live payment gateway flows.
              </p>
            </div>
          </div>

          {/* Controls to verify application features */}
          <div className="flex flex-wrap gap-2 relative z-10">
            <button 
              onClick={handleResetToFree}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/15 hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              Reset to Free
            </button>
            <button 
              onClick={handleIncrementCredits}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/15 hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              Refill +10 Credits
            </button>
            <button 
              onClick={() => handleAddDummyInvoice(5000, "Pro Core Plan (Monthly)", "eSewa")}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/15 hover:bg-emerald-500/20 transition-all cursor-pointer"
            >
              Seed Rs. 5,000 Receipt
            </button>
          </div>
        </div>
      )}

      {/* Main Grid: Info Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        
        {/* Card 1: Subscription Status */}
        <div className="lg:col-span-2 bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-2xl pointer-events-none" />
          
          <div className="space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block font-bold">Active License Plan</span>
                <div className="flex items-center space-x-2 mt-1">
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white font-sans font-bold">{currentPlan}</h3>
                  {currentPlan !== "Free" && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-500/10 text-blue-500 border border-blue-500/10 font-mono uppercase font-bold">
                      Premium
                    </span>
                  )}
                  {currentPlan === "Free" && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-200 dark:bg-white/10 text-slate-500 border border-transparent font-mono uppercase font-bold">
                      Basic
                    </span>
                  )}
                </div>
              </div>
              
              {/* Plan Icon badge */}
              <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-500">
                {currentPlan === "Enterprise" ? <ShieldCheck className="w-6 h-6" /> : currentPlan === "Pro Core" ? <Sparkles className="w-6 h-6" /> : <Zap className="w-6 h-6" />}
              </div>
            </div>

            {/* Description list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-white/5 text-xs font-medium">
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Pricing Tier</div>
                <div className="text-slate-800 dark:text-slate-200 font-bold font-bold text-sm">
                  {currentPlan === "Free" ? "Rs. 0 / Free Tier" : `Rs. ${planPrice.toLocaleString()} / ${billingCycle}`}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Subscription Status</div>
                <div className="flex items-center space-x-1.5">
                  <span className={`w-2 h-2 rounded-full ${planStatus === "active" ? "bg-emerald-500 animate-pulse" : "bg-rose-500"}`} />
                  <span className="text-slate-800 dark:text-slate-200 font-bold capitalize">{planStatus}</span>
                  {cancelAtEnd && <span className="text-[9px] text-amber-500 font-bold font-mono">(Canceled)</span>}
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Billing Cycle Renew Date</div>
                <div className="flex items-center space-x-1.5 text-slate-700 dark:text-slate-300">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{new Date(subState?.currentPeriodEnd || "").toLocaleDateString()}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">Secured Via</div>
                <div className="flex items-center space-x-1 text-slate-700 dark:text-slate-300 font-mono text-[10px] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Nepal Gateway (NPR)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Core Actions */}
          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row gap-3 items-center">
            {currentPlan === "Free" ? (
              <button
                onClick={() => setActiveTab("pricing")}
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/15 flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Upgrade License Plan</span>
              </button>
            ) : (
              <div className="w-full flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setActiveTab("pricing")}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Change Plan</span>
                </button>
                {cancelAtEnd ? (
                  <button
                    onClick={handleReactivateSubscription}
                    disabled={isUpdatingSub}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold border border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors cursor-pointer"
                  >
                    Reactivate Plan
                  </button>
                ) : (
                  <button
                    onClick={handleCancelSubscription}
                    disabled={isUpdatingSub}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold border border-rose-500 text-rose-600 dark:text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 transition-colors cursor-pointer"
                  >
                    Cancel Subscription
                  </button>
                )}
              </div>
            )}
            
            {currentPlan !== "Free" && (
              <p className="text-[10px] text-slate-400 mt-2 sm:mt-0 font-medium">
                Cancel anytime. License terms remain valid globally.
              </p>
            )}
          </div>
        </div>

        {/* Card 2: Rendering Credits Meter */}
        <div className="bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/5 blur-2xl pointer-events-none" />

          <div className="space-y-5">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block font-bold">Licensing Quotas</span>
            
            <div className="space-y-1">
              <div className="flex items-baseline justify-between">
                <h4 className="text-3xl font-black text-slate-900 dark:text-white font-mono font-bold">
                  {currentPlan === "Enterprise" ? "Unlimited" : `${creditsLimit - creditsUsed}`}
                </h4>
                <span className="text-xs font-bold text-slate-400">
                  {currentPlan === "Enterprise" ? "No constraints" : `out of ${creditsLimit} left`}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium">Monthly rendering server credits quota.</p>
            </div>

            {/* Slider meter */}
            {currentPlan !== "Enterprise" ? (
              <div className="space-y-2">
                <div className="w-full bg-slate-100 dark:bg-white/5 rounded-full h-3 overflow-hidden border border-slate-200/40 dark:border-white/5">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${100 - usagePercentage}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono font-bold">
                  <span>{creditsUsed} USED</span>
                  <span>{creditsLimit} LIMIT</span>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex items-center space-x-2.5 text-xs text-blue-600 dark:text-blue-400">
                <TrendingUp className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="font-bold">Enterprise quota limits removed!</span>
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-slate-100 dark:border-white/5 text-[10px] text-slate-400 font-medium leading-relaxed">
            Need high-volume credits? Our enterprise licensing can support custom API exports. <button onClick={() => setActiveTab("contact")} className="text-blue-500 hover:underline font-bold">Contact sales</button>.
          </div>
        </div>
      </div>

      {/* Grid: Payment Method & Support Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        
        {/* Card 3: Secure Payment Wallet Box */}
        <div className="lg:col-span-2 bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/5 blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block font-bold">Secure Nepal Wallet</span>
            
            {subState?.paymentMethod ? (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-3.5">
                  <div className={`w-12 h-8 rounded-lg flex items-center justify-center text-[10px] font-black text-white font-mono tracking-wider border border-white/10 shrink-0 font-bold ${
                    subState.paymentMethod.provider === "eSewa" ? "bg-[#60bb46]" : subState.paymentMethod.provider === "Khalti" ? "bg-[#5c2d91]" : "bg-[#ed1c24]"
                  }`}>
                    {subState.paymentMethod.provider}
                  </div>
                  <div className="text-left">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white capitalize font-bold">
                      {subState.paymentMethod.provider} Registered Wallet
                    </h4>
                    <p className="text-[10px] text-slate-400 font-mono font-semibold mt-0.5">
                      ID: {subState.paymentMethod.walletId}
                    </p>
                  </div>
                </div>
                
                <span className="text-[10px] font-mono font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10 font-bold">
                  Primary
                </span>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 flex items-center justify-between text-slate-400 text-xs">
                <div className="flex items-center space-x-2.5">
                  <Wallet className="w-5 h-5 text-slate-400 shrink-0" />
                  <span className="font-medium">No wallet linked yet. Wallet association occurs automatically on payment authorization.</span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() => {
                setWalletDetails({ provider: subState?.paymentMethod?.provider || "eSewa", walletId: subState?.paymentMethod?.walletId || "" });
                setShowWalletModal(true);
              }}
              className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Wallet className="w-4 h-4 text-blue-500" />
              <span>{subState?.paymentMethod ? "Replace Linked Wallet" : "Link Wallet Phone Number"}</span>
            </button>
            <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>NRB Guidelines Compliant Tokenization</span>
            </div>
          </div>
        </div>

        {/* Card 4: Support & FAQ Detail Box */}
        <div className="bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="space-y-4 text-left">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block font-bold">Licensing FAQ</span>
            
            <div className="space-y-3 text-xs">
              <div className="space-y-0.5">
                <h5 className="font-bold text-slate-800 dark:text-slate-200">Who owns the generated SVG logo nodes?</h5>
                <p className="text-[10px] text-slate-400 leading-relaxed">You retain full global IP ownership and trademark copyright rights upon payment.</p>
              </div>
              <div className="space-y-0.5">
                <h5 className="font-bold text-slate-800 dark:text-slate-200">Is eSewa / Khalti checkout instant?</h5>
                <p className="text-[10px] text-slate-400 leading-relaxed">Yes. Upon completing transactions inside the secure provider gateways, you are immediately redirected back with active premium credits.</p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 text-[10px] font-bold">
            <button onClick={() => setActiveTab("faq")} className="text-blue-500 hover:underline flex items-center space-x-1">
              <span>View all pricing terms</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Section: Invoices & Billing History */}
      <div className="bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/5 rounded-3xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-blue-600/5 blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="text-left">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-bold">NPR Billing Logs &amp; Invoices</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Download official VAT invoices and receipts generated for your tax reports.</p>
          </div>
          
          <Clock className="w-5 h-5 text-slate-400" />
        </div>

        {subState?.billingHistory && subState.billingHistory.length > 0 ? (
          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left text-xs font-medium">
              <thead>
                <tr className="border-b border-slate-100 dark:border-white/5 text-slate-400 font-mono text-[10px] uppercase font-bold">
                  <th className="py-3 px-4">Invoice ID</th>
                  <th className="py-3 px-4">Billing Date</th>
                  <th className="py-3 px-4">Description</th>
                  <th className="py-3 px-4">Charged Amount</th>
                  <th className="py-3 px-4">Gateway</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                {subState.billingHistory.map((invoice) => (
                  <tr key={invoice.id} className="text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[11px]">{invoice.id}</td>
                    <td className="py-3.5 px-4 text-[11px]">{new Date(invoice.date).toLocaleDateString()}</td>
                    <td className="py-3.5 px-4 font-bold text-[11px]">{invoice.plan}</td>
                    <td className="py-3.5 px-4 font-mono font-bold">Rs. {invoice.amount.toLocaleString()} NPR</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[10px]">{invoice.provider || "eSewa"}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/10 uppercase font-bold">
                        {invoice.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedInvoice(invoice)}
                        className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 font-bold transition-all text-[10px] text-blue-500 cursor-pointer"
                      >
                        <Download className="w-3 h-3" />
                        <span>View Receipt</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center text-slate-400 text-xs border border-dashed border-slate-200 dark:border-white/5 rounded-2xl relative z-10">
            <AlertCircle className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="font-bold">No Invoices Located</p>
            <p className="text-[10px] text-slate-400 mt-1">Activate a premium billing plan to generate subscription receipts.</p>
          </div>
        )}
      </div>

      {/* MODAL: Wallet Form */}
      {showWalletModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/10 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-scale-in text-left">
            <button 
              onClick={() => setShowWalletModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-2.5 mb-6 text-slate-900 dark:text-white">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-500">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold">Link Nepal Gateway Wallet</h3>
                <p className="text-[10px] text-slate-400 font-medium">Link your wallet mobile ID number directly on file.</p>
              </div>
            </div>

            <form onSubmit={handleWalletUpdateSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Gateway Provider</label>
                <select
                  value={walletDetails.provider}
                  onChange={(e) => setWalletDetails({ ...walletDetails, provider: e.target.value as "eSewa" | "Khalti" | "IME Pay" })}
                  className="w-full px-3 py-2 text-xs font-bold border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="eSewa">eSewa Mobile Wallet</option>
                  <option value="Khalti">Khalti Digital Portal</option>
                  <option value="IME Pay">IME Pay Wallet</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Wallet Phone Number ID</label>
                <input
                  type="text"
                  placeholder="98xxxxxxxx (10 digits)"
                  maxLength={10}
                  required
                  value={walletDetails.walletId}
                  onChange={(e) => setWalletDetails({ ...walletDetails, walletId: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowWalletModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md cursor-pointer"
                >
                  Associate Wallet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Printable Receipt View */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0A0A0B] border border-slate-200 dark:border-white/10 rounded-3xl max-w-lg w-full p-8 shadow-2xl relative animate-scale-in text-slate-900 dark:text-white text-left">
            
            {/* Top Close */}
            <button 
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Receipt Printable Segment */}
            <div id="printable-receipt-container" className="space-y-6">
              
              {/* Receipt Header */}
              <div className="flex justify-between items-start border-b border-slate-100 dark:border-white/5 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-1.5 text-blue-500 font-extrabold text-sm font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>LogoForge.AI</span>
                  </div>
                  <p className="text-[9px] text-slate-400">Durbarmarg, Kathmandu, Nepal</p>
                </div>
                <div className="text-right">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">VAT INVOICE / RECEIPT</h4>
                  <p className="text-[10px] font-mono font-bold text-slate-800 dark:text-white mt-1">{selectedInvoice.id}</p>
                </div>
              </div>

              {/* Company Info */}
              <div className="grid grid-cols-2 gap-4 text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                <div>
                  <span className="font-bold text-slate-700 dark:text-slate-300 uppercase block font-bold">BILLED TO:</span>
                  <span>Aaryan Alam</span><br />
                  <span>aaryanaalam2026@gmail.com</span><br />
                  <span>Country: Nepal</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-slate-700 dark:text-slate-300 uppercase block font-bold">TRANSACTION DETAILS:</span>
                  <span>Date: {new Date(selectedInvoice.date).toLocaleDateString()}</span><br />
                  <span>Payment Gateway: {selectedInvoice.provider || "eSewa"}</span><br />
                  <span>Status: SECURE PAID (NPR)</span>
                </div>
              </div>

              {/* Table details */}
              <div className="border border-slate-100 dark:border-white/5 rounded-2xl overflow-hidden text-[10px]">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-white/5 text-slate-400 font-mono font-bold border-b border-slate-100 dark:border-white/5 uppercase text-[9px]">
                      <th className="py-2 px-3 text-left">Line Item Description</th>
                      <th className="py-2 px-3 text-center">Qty</th>
                      <th className="py-2 px-3 text-right">Unit Price</th>
                      <th className="py-2 px-3 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-slate-700 dark:text-slate-300">
                    <tr>
                      <td className="py-3 px-3 font-bold text-left">{selectedInvoice.plan}</td>
                      <td className="py-3 px-3 text-center">1</td>
                      <td className="py-3 px-3 text-right">Rs. {selectedInvoice.amount.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right font-bold">Rs. {selectedInvoice.amount.toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Calculations */}
              <div className="flex justify-end text-[10px]">
                <div className="w-1/2 space-y-1.5 border-t border-slate-100 dark:border-white/5 pt-3">
                  <div className="flex justify-between text-slate-500">
                    <span>Subtotal</span>
                    <span>Rs. {selectedInvoice.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>VAT / Sales Tax (0.00%)</span>
                    <span>Rs. 0</span>
                  </div>
                  <div className="flex justify-between text-slate-900 dark:text-white font-extrabold border-t border-slate-100 dark:border-white/5 pt-1.5 text-xs">
                    <span>Total Paid (NPR)</span>
                    <span>Rs. {selectedInvoice.amount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Legal Footer */}
              <div className="border-t border-slate-100 dark:border-white/5 pt-4 text-[9px] text-slate-400 leading-relaxed text-center">
                <p>This is a computer-generated tax receipt authorized via digital payment validation under laws of Nepal.</p>
                <p className="mt-1 font-bold">Thank you for subscribing to LogoForge.AI premium vector engine!</p>
              </div>
            </div>

            {/* Modal Controls */}
            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              >
                Close Receipt
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md flex items-center space-x-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
