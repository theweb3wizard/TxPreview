"use client";

import { type FC } from "react";
import { isValidHex } from "@/lib/ethers-utils";

interface PasteTxTabProps {
  rawTx: string;
  onRawTxChange: (val: string) => void;
  toAddress: string;
  onToAddressChange: (val: string) => void;
  fromAddress: string;
  onFromAddressChange: (val: string) => void;
  value: string;
  onValueChange: (val: string) => void;
}

export const PasteTxTab: FC<PasteTxTabProps> = ({
  rawTx, onRawTxChange,
  toAddress, onToAddressChange,
  fromAddress, onFromAddressChange,
  value, onValueChange,
}) => {
  const hexValid = rawTx.length === 0 || isValidHex(rawTx.trim());
  const chars = rawTx.length;

  return (
    <div className="space-y-4 animate-fade-slide-down">
      <div>
        <label className="block text-sm font-medium text-[#f0f0f0] mb-1.5">
          To Address
        </label>
        <input
          type="text"
          value={toAddress}
          onChange={(e) => onToAddressChange(e.target.value)}
          placeholder="0x..."
          spellCheck={false}
          className="w-full bg-[#070708] border border-[rgba(255,255,255,0.06)] rounded-xl p-3 text-sm font-mono text-[#f0f0f0] placeholder-[#3a3a42] focus:outline-none focus:border-[#d4a574] transition-colors duration-200"
        />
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
          Value (ETH)
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          placeholder="0.01"
          spellCheck={false}
          className="w-full bg-[#070708] border border-[rgba(255,255,255,0.06)] rounded-xl p-3 text-sm font-mono text-[#f0f0f0] placeholder-[#3a3a42] focus:outline-none focus:border-[#d4a574] transition-colors duration-200"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm font-medium text-[#f0f0f0]">
            Calldata <span className="text-[#5a5a62] font-normal">(optional)</span>
          </label>
          {rawTx.length > 0 && (
            <span className={`text-xs font-mono ${hexValid ? "text-[#5a5a62]" : "text-[#ef4444]"}`}>
              {chars} chars
            </span>
          )}
        </div>
        <div className="relative group">
          <textarea
            value={rawTx}
            onChange={(e) => onRawTxChange(e.target.value)}
            placeholder="0x..."
            rows={4}
            spellCheck={false}
            className={`w-full bg-[#070708] border rounded-xl p-4 text-sm font-mono text-[#f0f0f0] placeholder-[#3a3a42] focus:outline-none focus:ring-0 transition-colors duration-200 resize-none ${
              rawTx.length > 0 && !hexValid
                ? "border-[#ef4444]"
                : "border-[rgba(255,255,255,0.06)] focus:border-[#d4a574]"
            }`}
          />
          {rawTx.length > 0 && hexValid && (
            <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-[#10b981] shadow-[0_0_6px_rgba(16,185,129,0.4)]" />
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <svg className="w-3.5 h-3.5 text-[#5a5a62]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <span className="text-xs text-[#5a5a62]">
          Leave calldata empty for simple ETH sends.
        </span>
      </div>
    </div>
  );
};
