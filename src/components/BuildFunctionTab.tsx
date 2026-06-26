"use client";

import { type FC } from "react";

interface AbiFunction {
  name: string;
  signature: string;
  selector: string;
  inputs: { name: string; type: string }[];
}

interface BuildFunctionTabProps {
  contractAddress: string;
  onContractAddressChange: (val: string) => void;
  fromAddress: string;
  onFromAddressChange: (val: string) => void;
  abiJson: string;
  onAbiJsonChange: (val: string) => void;
  selectedFunction: string;
  onSelectedFunctionChange: (val: string) => void;
  functionParams: Record<string, string>;
  onParamChange: (name: string, value: string) => void;
  abiFunctions: AbiFunction[];
  onFetchAbi: () => void;
  fetchingAbi: boolean;
}

export const BuildFunctionTab: FC<BuildFunctionTabProps> = ({
  contractAddress,
  onContractAddressChange,
  fromAddress,
  onFromAddressChange,
  abiJson,
  onAbiJsonChange,
  selectedFunction,
  onSelectedFunctionChange,
  functionParams,
  onParamChange,
  abiFunctions,
  onFetchAbi,
  fetchingAbi,
}) => {
  const currentFunc = abiFunctions.find((f) => f.name === selectedFunction);

  const typeColor = (type: string) => {
    if (type.startsWith("uint") || type.startsWith("int")) return "bg-[rgba(59,130,246,0.15)] text-blue-400";
    if (type.startsWith("address")) return "bg-[rgba(139,92,246,0.15)] text-purple-400";
    if (type.startsWith("bytes")) return "bg-[rgba(245,158,11,0.15)] text-amber-400";
    if (type === "bool") return "bg-[rgba(16,185,129,0.15)] text-emerald-400";
    return "bg-[rgba(255,255,255,0.06)] text-gray-400";
  };

  return (
    <div className="space-y-4 animate-fade-slide-down">
      <div>
        <label className="block text-sm font-medium text-[#f0f0f0] mb-1.5">
          Contract Address
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={contractAddress}
            onChange={(e) => onContractAddressChange(e.target.value)}
            placeholder="0x..."
            spellCheck={false}
            className="flex-1 bg-[#070708] border border-[rgba(255,255,255,0.06)] rounded-xl p-3 text-sm font-mono text-[#f0f0f0] placeholder-[#3a3a42] focus:outline-none focus:border-[#d4a574] transition-colors duration-200"
          />
          <button
            onClick={onFetchAbi}
            disabled={fetchingAbi || !contractAddress.trim()}
            className="flex-shrink-0 bg-[rgba(212,165,116,0.1)] hover:bg-[rgba(212,165,116,0.2)] disabled:bg-[rgba(255,255,255,0.03)] disabled:cursor-not-allowed border border-[rgba(212,165,116,0.2)] disabled:border-[rgba(255,255,255,0.06)] rounded-xl px-3 py-3 transition-colors duration-200"
            title="Fetch ABI from Etherscan"
          >
            {fetchingAbi ? (
              <div className="w-4 h-4 border-2 border-[#d4a574] border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-4 h-4 text-[#d4a574]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#f0f0f0] mb-1.5">
          From Address <span className="text-[#5a5a62] font-normal">(optional)</span>
        </label>
        <input
          type="text"
          value={fromAddress}
          onChange={(e) => onFromAddressChange(e.target.value)}
          placeholder="0x... (improves gas accuracy)"
          spellCheck={false}
          className="w-full bg-[#070708] border border-[rgba(255,255,255,0.06)] rounded-xl p-3 text-sm font-mono text-[#f0f0f0] placeholder-[#3a3a42] focus:outline-none focus:border-[#d4a574] transition-colors duration-200"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#f0f0f0] mb-1.5">
          Contract ABI
        </label>
        <textarea
          value={abiJson}
          onChange={(e) => onAbiJsonChange(e.target.value)}
          placeholder="[{...}]"
          rows={3}
          spellCheck={false}
          className="w-full bg-[#070708] border border-[rgba(255,255,255,0.06)] rounded-xl p-3 text-sm font-mono text-[#f0f0f0] placeholder-[#3a3a42] focus:outline-none focus:border-[#d4a574] transition-colors duration-200 resize-none"
        />
      </div>

      {abiFunctions.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-[#f0f0f0] mb-1.5">
            Function
          </label>
          <select
            value={selectedFunction}
            onChange={(e) => onSelectedFunctionChange(e.target.value)}
            className="w-full bg-[#070708] border border-[rgba(255,255,255,0.06)] rounded-xl p-3 text-sm text-[#f0f0f0] font-mono focus:outline-none focus:border-[#d4a574] transition-colors duration-200 appearance-none cursor-pointer"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%235a5a62' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
              backgroundPosition: "right 12px center",
              backgroundRepeat: "no-repeat",
              backgroundSize: "20px",
            }}
          >
            <option value="">Select a function</option>
            {abiFunctions.map((f) => (
              <option key={f.selector} value={f.name} className="bg-[#111113]">
                {f.signature}
              </option>
            ))}
          </select>
        </div>
      )}

      {currentFunc && currentFunc.inputs.length > 0 && (
        <div className="space-y-3">
          <label className="block text-sm font-medium text-[#f0f0f0]">
            Parameters
          </label>
          {currentFunc.inputs.map((input) => (
            <div key={input.name}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-[#8a8a92]">{input.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${typeColor(input.type)} font-mono`}>
                  {input.type}
                </span>
              </div>
              <input
                type="text"
                value={functionParams[input.name] ?? ""}
                onChange={(e) => onParamChange(input.name, e.target.value)}
                placeholder={input.type}
                spellCheck={false}
                className="w-full bg-[#070708] border border-[rgba(255,255,255,0.06)] rounded-xl p-2.5 text-sm font-mono text-[#f0f0f0] placeholder-[#3a3a42] focus:outline-none focus:border-[#d4a574] transition-colors duration-200"
              />
            </div>
          ))}
        </div>
      )}

      {abiFunctions.length === 0 && abiJson.trim() && (
        <p className="text-xs text-[#f59e0b] bg-[rgba(245,158,11,0.08)] border border-[rgba(245,158,11,0.2)] rounded-lg px-3 py-2">
          No functions found in ABI. Check the JSON format.
        </p>
      )}
    </div>
  );
};
