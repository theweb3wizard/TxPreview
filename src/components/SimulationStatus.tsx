"use client";

import { type FC, useEffect, useState } from "react";

interface SimulationStatusProps {
  loading: boolean;
  error: string | null;
  gasUsed?: string;
  onRetry?: () => void;
}

export const SimulationStatus: FC<SimulationStatusProps> = ({
  loading, error, gasUsed, onRetry,
}) => {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!loading) { setElapsed(0); return; }
    const interval = setInterval(() => setElapsed((s) => s + 1), 100);
    return () => clearInterval(interval);
  }, [loading]);

  if (!loading && !error && !gasUsed) {
    return (
      <div className="relative bg-[#111113] border border-[rgba(255,255,255,0.06)] rounded-2xl p-8 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(212,165,116,0.02)] to-transparent" />
        <div className="relative">
          <svg className="w-10 h-10 mx-auto mb-3 text-[#3a3a42]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
          <div className="text-[#5a5a62] text-sm">
            Paste a transaction or build a function call to simulate.
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="relative bg-[#111113] border border-[rgba(212,165,116,0.15)] rounded-2xl p-6 space-y-4 overflow-hidden animate-border-pulse">
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(212,165,116,0.03)] to-transparent" />
        <div className="relative flex items-center gap-4">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-2 border-[rgba(212,165,116,0.15)]" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#d4a574] animate-spin" />
            <div className="w-2 h-2 rounded-full bg-[#d4a574] shadow-[0_0_8px_rgba(212,165,116,0.5)]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[#f0f0f0] text-sm font-medium flex items-center gap-2">
              Simulating
              <span className="flex gap-1">
                <span className="w-1 h-1 rounded-full bg-[#d4a574] animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1 h-1 rounded-full bg-[#d4a574] animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1 h-1 rounded-full bg-[#d4a574] animate-bounce" style={{ animationDelay: "300ms" }} />
              </span>
            </div>
            <div className="text-xs text-[#5a5a62] mt-0.5 font-mono">
              Alchemy Enhanced API &middot; {(elapsed / 10).toFixed(1)}s
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-[#5a5a62] font-mono">estimating...</div>
            <div className="text-[10px] text-[#3a3a42]">Sepolia</div>
          </div>
        </div>
        <div className="relative h-1 bg-[rgba(255,255,255,0.03)] rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#d4a574] to-transparent rounded-full animate-[shimmer_1.5s_ease-in-out_infinite]" style={{ backgroundSize: "200% 100%" }} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative bg-[#111113] border border-[rgba(239,68,68,0.2)] rounded-2xl p-6 space-y-3 animate-shake overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(239,68,68,0.03)] to-transparent" />
        <div className="relative flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-[rgba(239,68,68,0.15)] flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg className="w-4 h-4 text-[#ef4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[#ef4444] font-medium text-sm">Simulation Failed</div>
            <p className="text-[#8a8a92] text-sm mt-1">{error}</p>
            {onRetry && (
              <button
                onClick={onRetry}
                className="mt-3 text-sm font-medium text-[#d4a574] hover:text-[#e8c49a] transition-colors duration-200"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-[#111113] border border-[rgba(16,185,129,0.2)] rounded-2xl p-6 space-y-4 overflow-hidden animate-pulse-glow">
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(16,185,129,0.03)] to-transparent" />
      <div className="relative flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-[rgba(16,185,129,0.12)] flex items-center justify-center">
          <svg className="w-5 h-5 text-[#10b981]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[#10b981] font-medium text-sm">Simulation Successful</div>
          {gasUsed && (
            <div className="mt-2">
              <div className="text-[#5a5a62] text-xs uppercase tracking-wider font-medium mb-0.5">
                Estimated Gas
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-[#f0f0f0] font-mono tabular-nums">
                  {Number(gasUsed).toLocaleString()}
                </span>
                <span className="text-sm text-[#5a5a62] font-mono">gas</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
