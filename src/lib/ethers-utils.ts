import { Interface, Transaction, formatEther, formatUnits, id } from "ethers";
import type { AssetChange, DecodedEvent } from "./types";

export function isValidHex(value: string): boolean {
  return /^0x[a-fA-F0-9]*$/.test(value);
}

export function parseRawTx(hex: string): { to: string; value?: string; data?: string } | null {
  try {
    if (!isValidHex(hex)) return null;
    const parsed = Transaction.from(hex);
    return {
      to: parsed.to ?? "",
      value: parsed.value ? parsed.value.toString() : undefined,
      data: parsed.data ?? undefined,
    };
  } catch {
    return null;
  }
}

export function getFunctionSelectors(abi: string): { name: string; signature: string; selector: string; inputs: { name: string; type: string }[] }[] {
  try {
    const parsed = JSON.parse(abi);
    return parsed
      .filter((item: Record<string, unknown>) => item.type === "function")
      .map((item: Record<string, unknown>) => {
        const name = item.name as string;
        const inputs = (item.inputs as { name: string; type: string }[]) ?? [];
        const signature = `${name}(${inputs.map((i) => i.type).join(",")})`;
        const selector = id(signature).slice(0, 10);
        return { name, signature, selector, inputs };
      });
  } catch {
    return [];
  }
}

export function encodeFunctionData(abi: string, functionName: string, params: unknown[]): string {
  const iface = new Interface(abi);
  return iface.encodeFunctionData(functionName, params);
}

export function decodeFunctionResult(abi: string, functionName: string, data: string): string {
  try {
    const iface = new Interface(abi);
    const result = iface.decodeFunctionResult(functionName, data);
    return JSON.stringify(toPlainObject(result));
  } catch {
    return data;
  }
}

export function parseDecodedLogs(logs: { name?: string; signature?: string; args?: Record<string, unknown> }[]): DecodedEvent[] {
  return logs.map((log) => ({
    name: log.name ?? "Unknown Event",
    signature: log.signature ?? "",
    args: log.args ? Object.fromEntries(Object.entries(log.args).map(([k, v]) => [k, String(v ?? "")])) : {},
  }));
}

export function formatNativeBalance(raw: string): string {
  try {
    return formatEther(raw);
  } catch {
    return raw;
  }
}

export function formatTokenBalance(raw: string, decimals: number): string {
  try {
    return formatUnits(raw, decimals);
  } catch {
    return raw;
  }
}

export function formatChange(change: AssetChange): string {
  if (!change.amount || change.amount === "0") return "0";
  if (change.assetType === "NATIVE") {
    return parseFloat(formatNativeBalance(change.amount)).toFixed(6);
  }
  const dec = change.decimals ?? 18;
  return parseFloat(formatTokenBalance(change.amount, dec)).toFixed(6);
}

export function shortenAddress(addr: string): string {
  if (!addr || addr.length < 10) return addr;
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

function toPlainObject(value: unknown): unknown {
  if (typeof value === "bigint") return value.toString();
  if (Array.isArray(value)) return value.map(toPlainObject);
  if (value && typeof value === "object") {
    const obj: Record<string, unknown> = {};
    for (const key of Object.keys(value)) {
      if (!/^\d+$/.test(key)) {
        obj[key] = toPlainObject((value as Record<string, unknown>)[key]);
      }
    }
    return obj;
  }
  return value;
}
