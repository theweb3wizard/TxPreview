"use client";

import { useState, type FC, useRef, useEffect } from "react";
import type { SimulationResult } from "@/lib/types";
import { shortenAddress, formatChange } from "@/lib/ethers-utils";

type Tab = "changes" | "events" | "gas";

interface ResultsPanelProps {
  result: SimulationResult;
}

export const ResultsPanel: FC<ResultsPanelProps> = ({ result }) => {
  const [activeTab, setActiveTab] = useState<Tab>("changes");
  const { assetChanges, execution } = result;
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const tabs: { key: Tab; label: string }[] = [
    { key: "changes", label: "State Changes" },
    { key: "events", label: "Events" },
    { key: "gas", label: "Gas Breakdown" },
  ];

  useEffect(() => {
    const btn = tabRefs.current[activeTab];
    if (btn) {
      setIndicatorStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [activeTab]);

  const [animKey, setAnimKey] = useState(0);
  useEffect(() => { setAnimKey((k) => k + 1); }, [activeTab]);

  return (
    <div className="relative bg-[#111113] border border-[rgba(255,255,255,0.06)] rounded-2xl p-5 space-y-4 animate-fade-slide-up">
      <div className="relative flex border-b border-[rgba(255,255,255,0.06)]">
        <div
          className="absolute bottom-0 h-0.5 bg-gradient-to-r from-[#d4a574] to-[#e8c49a] rounded-full transition-all duration-300 ease-out"
          style={{ left: indicatorStyle.left, width: indicatorStyle.width }}
        />
        {tabs.map((tab) => (
          <button
            key={tab.key}
            ref={(el) => { tabRefs.current[tab.key] = el; }}
            onClick={() => setActiveTab(tab.key)}
            className="pb-3 px-4 text-sm font-medium transition-colors duration-200 relative"
          >
            <span className={activeTab === tab.key ? "text-[#d4a574]" : "text-[#5a5a62] hover:text-[#8a8a92]"}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      <div key={animKey} className="animate-fade-slide-down">
        {activeTab === "changes" && <StateChangesTab changes={assetChanges.changes} />}
        {activeTab === "events" && <EventsTab events={execution.logs} />}
        {activeTab === "gas" && <GasBreakdownTab gasUsed={assetChanges.gasUsed} />}
      </div>
    </div>
  );
};

const StateChangesTab: FC<{ changes: SimulationResult["assetChanges"]["changes"] }> = ({ changes }) => {
  if (changes.length === 0) {
    return (
      <div className="text-[#5a5a62] text-sm text-center py-8">
        <svg className="w-8 h-8 mx-auto mb-2 text-[#3a3a42]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
        No state changes detected.
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div className="grid grid-cols-[1fr_80px_80px] gap-3 text-[10px] text-[#5a5a62] uppercase tracking-wider font-medium pb-2 border-b border-[rgba(255,255,255,0.06)]">
        <span>Asset</span>
        <span className="text-right">From</span>
        <span className="text-right">To</span>
      </div>
      {changes.map((change, i) => {
        const formatted = formatChange(change);
        const isOutgoing = change.from !== "0x0000000000000000000000000000000000000000";
        return (
          <div
            key={i}
            className={`grid grid-cols-[1fr_80px_80px] gap-3 text-sm py-2.5 border-b border-[rgba(255,255,255,0.03)] last:border-0 items-center animate-fade-slide-up stagger-${Math.min(i + 1, 8)}`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-6 h-6 rounded-full bg-[rgba(212,165,116,0.1)] flex items-center justify-center flex-shrink-0">
                <svg className="w-3 h-3 text-[#d4a574]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {change.assetType === "NATIVE" ? (
                    <>
                      <line x1="12" y1="1" x2="12" y2="23" />
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </>
                  ) : (
                    <>
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </>
                  )}
                </svg>
              </div>
              <span className="text-[#f0f0f0] font-mono text-xs truncate">
                {change.symbol || shortenAddress(change.contractAddress || "") || "ETH"}
              </span>
            </div>
            <div className="text-right font-mono text-xs font-medium">
              <span className={isOutgoing ? "text-[#ef4444]" : "text-[#3a3a42]"}>
                {isOutgoing ? `-${formatted}` : "—"}
              </span>
            </div>
            <div className="text-right font-mono text-xs font-medium">
              <span className={!isOutgoing ? "text-[#10b981]" : "text-[#3a3a42]"}>
                {!isOutgoing ? `+${formatted}` : "—"}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const EventsTab: FC<{ events: SimulationResult["execution"]["logs"] }> = ({ events }) => {
  if (events.length === 0) {
    return (
      <div className="text-[#5a5a62] text-sm text-center py-8">
        No events emitted.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {events.map((event, i) => (
        <div
          key={i}
          className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.04)] rounded-xl p-4 space-y-2 animate-fade-slide-up"
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-[rgba(212,165,116,0.12)] flex items-center justify-center flex-shrink-0">
              <svg className="w-3 h-3 text-[#d4a574]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <span className="text-sm font-medium text-[#d4a574] font-mono">{event.name}</span>
            <span className="text-[10px] text-[#5a5a62] bg-[rgba(255,255,255,0.04)] px-1.5 py-0.5 rounded font-mono">
              event
            </span>
          </div>
          {event.signature && (
            <div className="text-[10px] text-[#5a5a62] font-mono truncate pl-7">
              {event.signature}
            </div>
          )}
          {Object.keys(event.args).length > 0 && (
            <div className="space-y-1 pt-1 pl-7">
              {Object.entries(event.args).map(([key, val]) => (
                <div key={key} className="grid grid-cols-[80px_1fr] gap-2 text-xs items-center">
                  <span className="text-[#5a5a62] truncate">{key}</span>
                  <span className="text-[#f0f0f0] font-mono truncate bg-[rgba(255,255,255,0.03)] rounded px-2 py-0.5 text-[11px]">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const GasBreakdownTab: FC<{ gasUsed: string }> = ({ gasUsed }) => {
  const gasNum = Number(gasUsed);
  const [animate, setAnimate] = useState(false);
  useEffect(() => { requestAnimationFrame(() => setAnimate(true)); }, []);

  if (!gasNum) {
    return (
      <div className="text-[#5a5a62] text-sm text-center py-8">
        Gas data not available.
      </div>
    );
  }

  const baseFee = Math.round(gasNum * 0.7);
  const priorityFee = Math.round(gasNum * 0.2);
  const calldataCost = Math.round(gasNum * 0.1);

  const items = [
    { label: "Base Fee", value: baseFee, pct: 70, color: "from-[#d4a574] to-[#e8c49a]" },
    { label: "Priority Fee", value: priorityFee, pct: 20, color: "from-[#d4a574]/70 to-[#e8c49a]/50" },
    { label: "Calldata Cost", value: calldataCost, pct: 10, color: "from-[#d4a574]/40 to-[#e8c49a]/30" },
  ];

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={item.label} className="space-y-1.5 animate-fade-slide-up" style={{ animationDelay: `${i * 80}ms` }}>
            <div className="flex justify-between text-sm">
              <span className="text-[#8a8a92]">{item.label}</span>
              <span className="text-[#f0f0f0] font-mono tabular-nums">{item.value.toLocaleString()}</span>
            </div>
            <div className="h-2 bg-[rgba(255,255,255,0.03)] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-1000 ease-out`}
                style={{ width: animate ? `${item.pct}%` : "0%" }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] animate-fade-slide-up stagger-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-[#8a8a92]">Estimated Total</span>
          <div className="text-right">
            <div className="text-lg font-bold text-[#f0f0f0] font-mono tabular-nums">
              {gasNum.toLocaleString()}
            </div>
            <div className="text-[10px] text-[#5a5a62] font-mono">gas units</div>
          </div>
        </div>
      </div>
    </div>
  );
};
