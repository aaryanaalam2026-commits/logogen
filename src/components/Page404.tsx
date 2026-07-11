/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, Home, CornerDownLeft } from "lucide-react";

interface Page404Props {
  onBackToHome: () => void;
}

export default function Page404({ onBackToHome }: Page404Props) {
  return (
    <div className="max-w-md mx-auto text-center py-20 px-6 space-y-8 flex-grow flex flex-col justify-center relative z-10">
      
      {/* Decorative floating icon */}
      <div className="relative flex items-center justify-center w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-3xl shadow-xl shadow-blue-600/15 mx-auto animate-pulse">
        <span className="text-3xl font-sans font-black">404</span>
      </div>

      <div className="space-y-3 text-center">
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
          Asset Coordinates Lost
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
          The requested page route could not be mapped within our vector directory. It may have been unmounted or moved.
        </p>
      </div>

      {/* Recover link CTA */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
        <button
          onClick={onBackToHome}
          className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-500/15 hover:scale-[1.01] transition-transform flex items-center justify-center space-x-1.5 cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Return to Workspace</span>
        </button>

        <button
          onClick={onBackToHome}
          className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-transform flex items-center justify-center space-x-1.5 cursor-pointer"
        >
          <CornerDownLeft className="w-4 h-4 text-blue-500" />
          <span>Backtrack Route</span>
        </button>
      </div>

    </div>
  );
}
