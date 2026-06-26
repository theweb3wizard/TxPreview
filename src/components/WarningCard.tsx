"use client";

import { useState, type FC } from "react";
import type { Risk } from "@/lib/types";

const severityConfig = {
  critical: {
    gradient: "from-[rgba(239,68,68,0.12)] to-[rgba(239,68,68,0.03)]",
    border: "border-[rgba(239,68,68,0.25)]",
    text: "text-[#ef4444]",
    icon: (
      <svg className="w-4 h-4 text-[#ef4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  warning: {
    gradient: "from-[rgba(245,158,11,0.12)] to-[rgba(245,158,11,0.03)]",
    border: "border-[rgba(245,158,11,0.25)]",
    text: "text-[#f59e0b]",
    icon: (
      <svg className="w-4 h-4 text-[#f59e0b]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
  safe: {
    gradient: "from-[rgba(16,185,129,0.12)] to-[rgba(16,185,129,0.03)]",
    border: "border-[rgba(16,185,129,0.25)]",
    text: "text-[#10b981]",
    icon: (
      <svg className="w-4 h-4 text-[#10b981]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
};

interface WarningCardProps extends Risk {
  id: number;
}

export const WarningCard: FC<WarningCardProps> = ({ severity, message, dismissible = true, id }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const config = severityConfig[severity];

  return (
    <div
      className={`relative bg-gradient-to-r ${config.gradient} border ${config.border} rounded-xl px-4 py-3 flex items-start gap-3 overflow-hidden animate-fade-slide-right stagger-${Math.min(id + 1, 8)}`}
    >
      <div className="flex-shrink-0 mt-0.5">{config.icon}</div>
      <p className={`text-sm leading-5 flex-1 ${config.text}`}>{message}</p>
      {dismissible && (
        <button
          onClick={() => setDismissed(true)}
          className="text-[#3a3a42] hover:text-[#5a5a62] transition-colors duration-200 flex-shrink-0 mt-0.5"
          aria-label="Dismiss warning"
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
};
