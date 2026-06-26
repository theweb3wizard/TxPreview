import type { AssetChange, SimulateAssetChangesResult, SimulateExecutionResult, Risk, TxInput } from "./types";
import { id } from "ethers";

const API_KEY = process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || "";

function getBaseUrl(): string {
  const network = process.env.NEXT_PUBLIC_NETWORK || "sepolia";
  return `https://eth-${network}.g.alchemy.com/v2/${API_KEY}`;
}

async function rpc(method: string, params: unknown[]) {
  const res = await fetch(getBaseUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", method, params, id: 1 }),
  });
  if (!res.ok) {
    if (res.status === 429) throw new Error("Alchemy daily limit reached. Try again tomorrow.");
    throw new Error(`Alchemy API error: ${res.statusText}`);
  }
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || "Alchemy RPC error");
  return data.result;
}

export async function estimateGas(tx: TxInput): Promise<string> {
  const params: Record<string, string> = { to: tx.to };
  if (tx.from) params.from = tx.from;
  if (tx.value) params.value = tx.value;
  if (tx.data) params.data = tx.data;
  const result = await rpc("eth_estimateGas", [params]);
  return result;
}

export async function simulateAssetChanges(tx: TxInput): Promise<SimulateAssetChangesResult> {
  try {
    const txParams: Record<string, string> = { to: tx.to };
    if (tx.from) txParams.from = tx.from;
    if (tx.value) txParams.value = tx.value;
    if (tx.data) txParams.data = tx.data;
    const result = await rpc("alchemy_simulateAssetChanges", [txParams]);
    return {
      changes: result.changes ?? [],
      gasUsed: result.gasUsed ?? "0",
      error: result.error,
    };
  } catch {
    const gasUsed = await estimateGas(tx);
    return { changes: [], gasUsed, error: undefined };
  }
}

export async function simulateExecution(tx: TxInput): Promise<SimulateExecutionResult> {
  try {
    const txParams: Record<string, string> = { to: tx.to };
    if (tx.from) txParams.from = tx.from;
    if (tx.value) txParams.value = tx.value;
    if (tx.data) txParams.data = tx.data;
    const result = await rpc("alchemy_simulateExecution", [txParams]);
    return {
      logs: (result.logs ?? []).map((log: Record<string, unknown>) => ({
        name: (log as { name?: string }).name ?? "Unknown",
        signature: (log as { signature?: string }).signature ?? "",
        args: (log as { args?: Record<string, string> }).args ?? {},
      })),
      gasUsed: result.gasUsed ?? "0",
      status: result.status ?? "0x1",
      returnData: result.returnData,
      error: result.error,
    };
  } catch {
    const gasUsed = await estimateGas(tx);
    return { logs: [], gasUsed, status: "0x1", error: undefined };
  }
}

export async function simulateAll(tx: TxInput): Promise<{ assetChanges: SimulateAssetChangesResult; execution: SimulateExecutionResult }> {
  const gasPromise = estimateGas(tx);
  const [assetChanges, execution] = await Promise.all([
    simulateAssetChanges(tx),
    simulateExecution(tx),
  ]);

  const gasUsed = execution.gasUsed || assetChanges.gasUsed || String(await gasPromise);

  return {
    assetChanges: { ...assetChanges, gasUsed },
    execution: { ...execution, gasUsed },
  };
}

export function detectRisks(
  changes: AssetChange[],
  gasUsed: string,
  functionName?: string,
  toAddress?: string
): Risk[] {
  const risks: Risk[] = [];
  const gas = Number(gasUsed);

  if (gas > 1_000_000) {
    risks.push({
      severity: "warning",
      message: "Unusually high gas estimate. This transaction may be expensive or fail.",
    });
  }

  if (functionName === "approve") {
    const hasZeroAddress = changes.some(
      (c) => c.to === "0x0000000000000000000000000000000000000000"
    );
    if (hasZeroAddress) {
      risks.push({
        severity: "critical",
        message: "Approving to the zero address. This may be malicious.",
      });
    }
    risks.push({
      severity: "warning",
      message: "Token approval granted. The spender can move your tokens.",
    });
  }

  if (functionName === "permit" || functionName === "permit2") {
    risks.push({
      severity: "warning",
      message: "Off-chain permit signature detected. Verify the domain and spender.",
    });
  }

  if (!toAddress || toAddress === "0x0000000000000000000000000000000000000000") {
    risks.push({
      severity: "critical",
      message: "Transaction targets the zero address. Verify the contract address.",
    });
  }

  return risks;
}
