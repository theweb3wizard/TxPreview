"use client";

import { useState, useCallback } from "react";
import { TxInput } from "@/components/TxInput";
import { SimulationStatus } from "@/components/SimulationStatus";
import { ResultsPanel } from "@/components/ResultsPanel";
import { WarningCard } from "@/components/WarningCard";
import { Sidebar } from "@/components/Sidebar";
import { useSimulation } from "@/hooks/useSimulation";
import { useTxInput } from "@/hooks/useTxInput";
import { saveScenario } from "@/lib/localStorage";
import type { SavedScenario } from "@/lib/types";

export default function Home() {
  const sim = useSimulation();
  const input = useTxInput();

  const [sidebarRefreshKey, setSidebarRefreshKey] = useState(0);

  const handleSimulate = useCallback(() => {
    const tx = input.buildTx();
    if (!tx) return;
    sim.simulate(tx);
  }, [input, sim]);

  const handleRetry = useCallback(() => {
    const tx = input.buildTx();
    if (!tx) return;
    sim.simulate(tx);
  }, [input, sim]);

  const handleSave = useCallback(() => {
    if (!sim.result) return;
    const tx = input.buildTx();
    if (!tx) return;
    saveScenario(tx, sim.result);
    setSidebarRefreshKey((k) => k + 1);
  }, [sim.result, input]);

  const handleSelectScenario = useCallback(
    (scenario: SavedScenario) => {
      input.resetForm();
      if (scenario.tx.data && !scenario.tx.functionName) {
        input.setMode("paste");
        input.setToAddress(scenario.tx.to);
        input.setRawTx(scenario.tx.data);
        if (scenario.tx.value) input.setTxValue(scenario.tx.value);
        if (scenario.tx.from) input.setFromAddress(scenario.tx.from);
      } else if (scenario.tx.functionName) {
        input.setMode("build");
        input.setContractAddress(scenario.tx.to);
        if (scenario.tx.abi) input.setAbiJson(scenario.tx.abi);
        if (scenario.tx.functionName)
          input.setSelectedFunction(scenario.tx.functionName);
        if (scenario.tx.params) {
          Object.entries(scenario.tx.params).forEach(([k, v]) =>
            input.setParam(k, v)
          );
        }
        if (scenario.tx.from) input.setFromAddress(scenario.tx.from);
      }
      sim.simulate(scenario.tx);
    },
    [input, sim]
  );

  const hasEmptyChanges = sim.result?.assetChanges.changes.length === 0 && sim.result?.assetChanges.gasUsed !== "0";

  return (
    <div className="min-h-screen bg-[#070708] relative">
      <div className="fixed inset-0 bg-grid pointer-events-none opacity-60" />

      <div className="fixed top-[-30%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[rgba(212,165,116,0.03)] rounded-full blur-[120px] pointer-events-none" />

      <header className="relative border-b border-[rgba(255,255,255,0.05)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#d4a574] to-[#a07850] flex items-center justify-center">
                <svg className="w-4 h-4 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <div className="absolute inset-0 rounded-lg bg-[rgba(212,165,116,0.2)] blur-md scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="text-lg font-bold tracking-tight text-gradient-gold">
              TxPreview
            </span>
            <span className="hidden sm:inline text-xs text-[#5a5a62] font-medium">
              Simulate before you sign
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[10px] text-[#5a5a62] border border-[rgba(255,255,255,0.06)] rounded-full px-3 py-1.5 font-mono uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] shadow-[0_0_6px_rgba(16,185,129,0.4)]" />
              Sepolia
            </span>
          </div>
        </div>
      </header>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-80 space-y-6">
            <TxInput
              mode={input.mode}
              onModeChange={input.setMode}
              rawTx={input.rawTx}
              onRawTxChange={input.setRawTx}
              toAddress={input.toAddress}
              onToAddressChange={input.setToAddress}
              fromAddress={input.fromAddress}
              onFromAddressChange={input.setFromAddress}
              txValue={input.txValue}
              onTxValueChange={input.setTxValue}
              contractAddress={input.contractAddress}
              onContractAddressChange={input.setContractAddress}
              abiJson={input.abiJson}
              onAbiJsonChange={input.setAbiJson}
              selectedFunction={input.selectedFunction}
              onSelectedFunctionChange={input.setSelectedFunction}
              functionParams={input.functionParams}
              onParamChange={input.setParam}
              abiFunctions={input.abiFunctions}
              validationError={input.validationError}
              loading={sim.loading}
              onSimulate={handleSimulate}
              onFetchAbi={input.handleFetchAbi}
              fetchingAbi={input.fetchingAbi}
            />

            <div className="hidden lg:block">
              <Sidebar
                onSelectScenario={handleSelectScenario}
                refreshKey={sidebarRefreshKey}
              />
            </div>
          </div>

          <div className="flex-1 space-y-6 min-w-0">
            <div className="animate-fade-slide-up">
              <SimulationStatus
                loading={sim.loading}
                error={sim.error}
                gasUsed={sim.result?.assetChanges.gasUsed}
                onRetry={handleRetry}
              />
            </div>

            {hasEmptyChanges && sim.result && !sim.loading && !sim.error && (
              <div className="bg-[rgba(212,165,116,0.06)] border border-[rgba(212,165,116,0.15)] rounded-xl px-4 py-3 flex items-start gap-3 animate-fade-slide-down">
                <svg className="w-4 h-4 text-[#d4a574] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <p className="text-xs text-[#d4a574] leading-5">
                  Alchemy Transaction Simulation API is currently degraded. Gas estimates are accurate, but detailed state changes and events are unavailable until the API is restored.
                </p>
              </div>
            )}

            {sim.warnings.length > 0 && (
              <div className="space-y-2">
                {sim.warnings.map((warning, i) => (
                  <WarningCard key={i} {...warning} id={i} />
                ))}
              </div>
            )}

            {sim.result && (
              <div className="space-y-4">
                <ResultsPanel result={sim.result} />
                <button
                  onClick={handleSave}
                  className="group flex items-center gap-2 text-sm text-[#5a5a62] hover:text-[#d4a574] transition-colors duration-200 animate-fade-slide-up"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                    <polyline points="17 21 17 13 7 13 7 21" />
                    <polyline points="7 3 7 8 15 8" />
                  </svg>
                  Save Scenario
                </button>
              </div>
            )}
          </div>

          <div className="block lg:hidden w-full animate-fade-slide-up stagger-4">
            <Sidebar
              onSelectScenario={handleSelectScenario}
              refreshKey={sidebarRefreshKey}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
