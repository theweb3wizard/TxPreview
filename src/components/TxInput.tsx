"use client";

import { type FC, useRef, useEffect, useState } from "react";
import { PasteTxTab } from "./PasteTxTab";
import { BuildFunctionTab } from "./BuildFunctionTab";
import type { InputMode } from "@/lib/types";

interface TxInputProps {
  mode: InputMode;
  onModeChange: (mode: InputMode) => void;
  rawTx: string;
  onRawTxChange: (val: string) => void;
  toAddress: string;
  onToAddressChange: (val: string) => void;
  fromAddress: string;
  onFromAddressChange: (val: string) => void;
  txValue: string;
  onTxValueChange: (val: string) => void;
  contractAddress: string;
  onContractAddressChange: (val: string) => void;
  abiJson: string;
  onAbiJsonChange: (val: string) => void;
  selectedFunction: string;
  onSelectedFunctionChange: (val: string) => void;
  functionParams: Record<string, string>;
  onParamChange: (name: string, value: string) => void;
  abiFunctions: { name: string; signature: string; selector: string; inputs: { name: string; type: string }[] }[];
  validationError: string | null;
  loading: boolean;
  onSimulate: () => void;
  onFetchAbi: () => void;
  fetchingAbi: boolean;
}

export const TxInput: FC<TxInputProps> = ({
  mode, onModeChange,
  rawTx, onRawTxChange,
  toAddress, onToAddressChange,
  fromAddress, onFromAddressChange,
  txValue, onTxValueChange,
  contractAddress, onContractAddressChange,
  abiJson, onAbiJsonChange,
  selectedFunction, onSelectedFunctionChange,
  functionParams, onParamChange,
  abiFunctions,
  validationError, loading, onSimulate,
  onFetchAbi, fetchingAbi,
}) => {
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const pasteRef = useRef<HTMLButtonElement>(null);
  const buildRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = mode === "paste" ? pasteRef.current : buildRef.current;
    if (btn) {
      setIndicatorStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [mode]);

  return (
    <div className="relative bg-[#111113] border border-[rgba(255,255,255,0.06)] rounded-2xl p-5 space-y-5 animate-fade-slide-up">
      <div className="relative flex border-b border-[rgba(255,255,255,0.06)]">
        <div
          className="absolute bottom-0 h-0.5 bg-gradient-to-r from-[#d4a574] to-[#e8c49a] rounded-full transition-all duration-300 ease-out"
          style={{ left: indicatorStyle.left, width: indicatorStyle.width }}
        />
        <button
          ref={pasteRef}
          onClick={() => onModeChange("paste")}
          className="pb-3 px-4 text-sm font-medium transition-colors duration-200 relative"
        >
          <span className={mode === "paste" ? "text-[#d4a574]" : "text-[#5a5a62] hover:text-[#8a8a92]"}>
            Paste Raw TX
          </span>
        </button>
        <button
          ref={buildRef}
          onClick={() => onModeChange("build")}
          className="pb-3 px-4 text-sm font-medium transition-colors duration-200 relative"
        >
          <span className={mode === "build" ? "text-[#d4a574]" : "text-[#5a5a62] hover:text-[#8a8a92]"}>
            Build Function Call
          </span>
        </button>
      </div>

      {mode === "paste" ? (
        <PasteTxTab
          rawTx={rawTx}
          onRawTxChange={onRawTxChange}
          toAddress={toAddress}
          onToAddressChange={onToAddressChange}
          fromAddress={fromAddress}
          onFromAddressChange={onFromAddressChange}
          value={txValue}
          onValueChange={onTxValueChange}
        />
      ) : (
        <BuildFunctionTab
          contractAddress={contractAddress}
          onContractAddressChange={onContractAddressChange}
          fromAddress={fromAddress}
          onFromAddressChange={onFromAddressChange}
          abiJson={abiJson}
          onAbiJsonChange={onAbiJsonChange}
          selectedFunction={selectedFunction}
          onSelectedFunctionChange={onSelectedFunctionChange}
          functionParams={functionParams}
          onParamChange={onParamChange}
          abiFunctions={abiFunctions}
          onFetchAbi={onFetchAbi}
          fetchingAbi={fetchingAbi}
        />
      )}

      {validationError && (
        <p className="text-xs text-[#ef4444] bg-[rgba(239,68,68,0.08)] border border-[rgba(239,68,68,0.2)] rounded-lg px-3 py-2 animate-shake">
          {validationError}
        </p>
      )}

      <button
        onClick={onSimulate}
        disabled={loading}
        className="relative w-full bg-gradient-to-r from-[#d4a574] to-[#c49564] hover:from-[#c49564] hover:to-[#b8864e] disabled:from-[#d4a574]/40 disabled:to-[#c49564]/40 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-xl transition-all duration-200 text-sm overflow-hidden group"
      >
        <span className="relative z-10">{loading ? "Simulating..." : "Simulate"}</span>
        <div className="absolute inset-0 bg-[rgba(255,255,255,0.1)] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      </button>
    </div>
  );
};
