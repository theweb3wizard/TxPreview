"use client";

import { useState, useEffect, type FC } from "react";
import type { SavedScenario } from "@/lib/types";
import { loadScenarios, clearScenarios } from "@/lib/localStorage";
import { shortenAddress } from "@/lib/ethers-utils";

interface SidebarProps {
  onSelectScenario: (scenario: SavedScenario) => void;
  refreshKey: number;
}

export const Sidebar: FC<SidebarProps> = ({ onSelectScenario, refreshKey }) => {
  const [scenarios, setScenarios] = useState<SavedScenario[]>([]);

  useEffect(() => {
    setScenarios(loadScenarios());
  }, [refreshKey]);

  const handleClear = () => {
    clearScenarios();
    setScenarios([]);
  };

  const timeAgo = (ts: number): string => {
    const seconds = Math.floor((Date.now() - ts) / 1000);
    if (seconds < 60) return "now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`;
    return `${Math.floor(seconds / 86400)}d`;
  };

  return (
    <div className="relative bg-[#111113] border border-[rgba(255,255,255,0.06)] rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-[#5a5a62]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <h3 className="text-sm font-medium text-[#f0f0f0]">Recent</h3>
        </div>
        {scenarios.length > 0 && (
          <button
            onClick={handleClear}
            className="text-xs text-[#5a5a62] hover:text-[#8a8a92] transition-colors duration-200"
          >
            Clear
          </button>
        )}
      </div>

      {scenarios.length === 0 && (
        <div className="text-[#3a3a42] text-xs text-center py-6">
          <svg className="w-6 h-6 mx-auto mb-2 text-[#3a3a42]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          No saved simulations yet
        </div>
      )}

      <div className="space-y-1.5 max-h-80 overflow-y-auto -mx-1 px-1">
        {scenarios.map((scenario) => (
          <button
            key={scenario.id}
            onClick={() => onSelectScenario(scenario)}
            className="group relative w-full text-left bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(212,165,116,0.05)] rounded-xl p-3 transition-all duration-200 border border-transparent hover:border-[rgba(212,165,116,0.12)]"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="text-xs text-[#f0f0f0] font-mono truncate group-hover:text-[#d4a574] transition-colors duration-200">
                  {scenario.label || shortenAddress(scenario.tx.to)}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-[#3a3a42] font-mono">
                    {shortenAddress(scenario.tx.to)}
                  </span>
                </div>
              </div>
              <span className="text-[10px] text-[#3a3a42] font-mono flex-shrink-0 mt-0.5">
                {timeAgo(scenario.timestamp)}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
