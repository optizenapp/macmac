"use client";

import { Download } from 'lucide-react';

export function DownloadBrochureButton() {
  return (
    <button 
      className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
      onClick={() => alert("Spec sheet download coming soon!")}
    >
      <Download size={20} />
      Download Brochure
    </button>
  );
}

