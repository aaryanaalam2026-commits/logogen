/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Shield, Scroll, CheckCircle } from "lucide-react";

export default function LegalPages() {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms">("privacy");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full text-left relative z-10">
      
      {/* Visual Subheader Toggle */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 pb-6 mb-8">
        <div>
          <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase block">
            REGULATORY POLICIES
          </span>
          <h1 className="text-2xl sm:text-3xl font-sans font-black text-slate-900 dark:text-white mt-1">
            {activeTab === "privacy" ? "Privacy Policy Statement" : "Terms of Service Agreement"}
          </h1>
        </div>

        <div className="flex items-center space-x-2 bg-slate-100 dark:bg-white/5 p-1.5 rounded-xl border border-slate-200 dark:border-white/5 shrink-0">
          <button
            onClick={() => setActiveTab("privacy")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all focus:outline-none cursor-pointer ${
              activeTab === "privacy"
                ? "bg-white dark:bg-[#0A0A0B] text-slate-900 dark:text-white shadow-sm border dark:border-white/10"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-blue-500" />
            <span>Privacy Policy</span>
          </button>
          
          <button
            onClick={() => setActiveTab("terms")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-all focus:outline-none cursor-pointer ${
              activeTab === "terms"
                ? "bg-white dark:bg-[#0A0A0B] text-slate-900 dark:text-white shadow-sm border dark:border-white/10"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Scroll className="w-3.5 h-3.5 text-blue-500" />
            <span>Terms of Service</span>
          </button>
        </div>
      </div>

      {activeTab === "privacy" ? (
        /* PRIVACY POLICY CONTENT */
        <div className="space-y-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
          
          <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-2 text-blue-600 dark:text-blue-400 text-xs">
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Last revised: July 10, 2026. This privacy policy applies to all vector assets compiled under the LogoForge platform.</span>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">1. Information We Collect</h2>
            <p>
              We collect minimal information required to render, compile, and distribute custom vector brand identities. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Input brand names and slogans provided inside our generator configuration forms.</li>
              <li>Operational preferences (chosen style, industry sectors, colors, typography, backing templates).</li>
              <li>Standard metadata (browser context, cookies for local dark mode toggle, and usage metrics).</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">2. Use of Collected Data</h2>
            <p>
              Your provided business names and branding configurations are passed securely to our internal backend API routes to trigger Google Gemini model assistance. Under no circumstances do we sell, distribute, or license your brand parameters to third-party marketing companies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">3. Cookies and State Persistence</h2>
            <p>
              LogoForge utilizes standard client-side storage technologies (such as localStorage) to keep your favorite designs, saved assets list, and dark mode configuration active. This persistent state resides completely inside your private browser cache and is never uploaded onto public servers without your permission.
            </p>
          </section>

        </div>
      ) : (
        /* TERMS OF SERVICE CONTENT */
        <div className="space-y-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
          
          <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-start gap-2 text-blue-600 dark:text-blue-400 text-xs">
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Last revised: July 10, 2026. Review your ownership and legal trademark permissions details.</span>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">1. Service Licensing &amp; IP</h2>
            <p>
              Any XML code or SVG vector graphic compiled and exported via our generator belongs completely to the generating user. LogoForge retains zero intellectual property rights, claims, or ongoing royalty liabilities over assets download.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">2. Acceptable Use Safeguards</h2>
            <p>
              Users are strictly prohibited from generating brand assets containing malicious code, defamatory slogans, or trademark-infringing parameters. We do not audit compiled words; the legal liability of brand registrations resides solely with the generating co-founder or corporate client.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-950 dark:text-white">3. Disclaimer of Warranties</h2>
            <p>
              LogoForge provides procedural logo compilation &ldquo;as is&rdquo; without guarantees of absolute legal uniqueness or trademark clearance. We advise running comprehensive USPTO audits prior to printing commercial physical collateral or completing Series funding.
            </p>
          </section>

        </div>
      )}

    </div>
  );
}
