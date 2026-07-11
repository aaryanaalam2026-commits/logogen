/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, MessageSquare, MapPin, Send, CheckCircle, ShieldAlert } from "lucide-react";

interface ContactSectionProps {
  showToast: (message: string, type?: "success" | "info" | "error") => void;
}

export default function ContactSection({ showToast }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "support",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFieldChange = (key: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      showToast("Please fill in all required form fields.", "error");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate premium dispatch delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      showToast("Support ticket dispatched successfully!", "success");
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full relative z-10">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase">
          COMMUNICATION HUB
        </span>
        <h1 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white">
          Contact Our Staff
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Need custom pricing, API licensing setups, or trademark assistance? Dispatched tickets are resolved within 4 working hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
        
        {/* Left Column: Coordinates */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
          
          <div className="space-y-6">
            <h3 className="text-lg font-black text-slate-950 dark:text-white">Branding Support Channels</h3>
            
            <div className="space-y-4">
              
              {/* Channel 1 */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">General Support</span>
                  <span className="text-xs text-slate-400 font-mono block">support@logoforge.ai</span>
                </div>
              </div>

              {/* Channel 2 */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-500 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Live Chat Agent</span>
                  <span className="text-xs text-slate-400 font-mono block">Average response: &lt;2 mins</span>
                </div>
              </div>

              {/* Channel 3 */}
              <div className="flex items-start space-x-3.5">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Headquarters</span>
                  <span className="text-xs text-slate-400 block">Vercel One, Suite 400, San Francisco, CA</span>
                </div>
              </div>

            </div>
          </div>

          {/* Secure disclosure footer details */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-150 dark:border-white/5 flex items-start gap-3">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
              Do not transmit sensitive keys or seed passwords. LogoForge team representatives will never ask you to expose private token logs.
            </p>
          </div>

        </div>

        {/* Right Column: Contact form visual block */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0A0A0B] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col justify-center">
          
          {/* Form visual glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-2xl pointer-events-none" />
          
          {isSuccess ? (
            /* Success state card */
            <div className="text-center space-y-4 max-w-sm mx-auto animate-bounce">
              <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="text-lg font-black text-slate-950 dark:text-white">Ticket Dispatched!</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Thank you, <b>{formData.name}</b>. Your request under subject <b>{formData.subject.toUpperCase()}</b> has been registered inside our ticketing queue.
              </p>
              
              <button
                onClick={() => {
                  setFormData({ name: "", email: "", subject: "support", message: "" });
                  setIsSuccess(false);
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all cursor-pointer"
              >
                Dispatch Another Ticket
              </button>
            </div>
          ) : (
            /* Validated contact form */
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              
              <div className="space-y-1.5 relative z-10">
                <label htmlFor="contactName" className="text-xs font-bold text-slate-700 dark:text-slate-300">Your Full Name <span className="text-pink-500">*</span></label>
                <input
                  id="contactName"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                  placeholder="e.g. Captain Picard"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5 relative z-10">
                <label htmlFor="contactEmail" className="text-xs font-bold text-slate-700 dark:text-slate-300">Email Address <span className="text-pink-500">*</span></label>
                <input
                  id="contactEmail"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  placeholder="e.g. picard@starfleet.org"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5 relative z-10">
                <label htmlFor="contactSubject" className="text-xs font-bold text-slate-700 dark:text-slate-300">Ticket Subject</label>
                <select
                  id="contactSubject"
                  value={formData.subject}
                  onChange={(e) => handleFieldChange("subject", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500/30 text-slate-900 dark:text-white"
                >
                  <option value="support">Branding Design Assistance</option>
                  <option value="sales">API &amp; Bulk Licensing Sales</option>
                  <option value="legal">Trademark &amp; Patent Audits</option>
                  <option value="other">General Inquiries</option>
                </select>
              </div>

              <div className="space-y-1.5 relative z-10">
                <label htmlFor="contactMessage" className="text-xs font-bold text-slate-700 dark:text-slate-300">Support Message Details <span className="text-pink-500">*</span></label>
                <textarea
                  id="contactMessage"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleFieldChange("message", e.target.value)}
                  placeholder="Explain your requirements..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500/30 leading-relaxed font-medium text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2.5 transition-all cursor-pointer relative z-10 ${
                  isSubmitting
                    ? "bg-slate-100 dark:bg-white/5 text-slate-400 border border-white/5"
                    : "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/15 hover:scale-[1.01]"
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? "Dispatching ticket..." : "Dispatch Ticket"}</span>
              </button>

            </form>
          )}

        </div>

      </div>

    </div>
  );
}
