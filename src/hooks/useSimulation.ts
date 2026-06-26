"use client";

import { useState, useCallback, useRef } from "react";
import type { TxInput, SimulationState, SimulationResult, Risk } from "@/lib/types";
import { simulateAll } from "@/lib/alchemy";
import { detectRisks } from "@/lib/alchemy";

export function useSimulation() {
  const [state, setState] = useState<SimulationState>({
    loading: false,
    result: null,
    error: null,
    warnings: [],
  });

  const abortRef = useRef<AbortController | null>(null);

  const simulate = useCallback(async (tx: TxInput) => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setState((prev) => ({ ...prev, loading: true, error: null, result: null, warnings: [] }));

    try {
      const { assetChanges, execution } = await simulateAll(tx);

      if (controller.signal.aborted) return;

      const warnings = detectRisks(
        assetChanges.changes,
        assetChanges.gasUsed,
        tx.functionName,
        tx.to
      );

      if (execution.status === "0x0") {
        warnings.unshift({
          severity: "critical",
          message: execution.error
            ? `Reverted: ${execution.error}`
            : "Transaction reverted.",
        });
      }

      const result: SimulationResult = {
        assetChanges,
        execution,
        timestamp: Date.now(),
      };

      setState({ loading: false, result, error: null, warnings });
    } catch (err) {
      if (controller.signal.aborted) return;
      const message = err instanceof Error ? err.message : "Simulation failed unexpectedly.";
      setState((prev) => ({ ...prev, loading: false, error: message }));
    }
  }, []);

  const reset = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    setState({ loading: false, result: null, error: null, warnings: [] });
  }, []);

  return { ...state, simulate, reset, loading: state.loading };
}
