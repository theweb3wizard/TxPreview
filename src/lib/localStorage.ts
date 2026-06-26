import type { SavedScenario, TxInput, SimulationResult } from "./types";

const STORAGE_KEY = "txpreview_scenarios";
const MAX_SCENARIOS = 10;

export function saveScenario(tx: TxInput, result: SimulationResult): SavedScenario {
  const scenarios = loadScenarios();
  const scenario: SavedScenario = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    tx,
    result,
    timestamp: Date.now(),
    label: `${tx.functionName || "raw tx"} — ${tx.to.slice(0, 10)}...`,
  };
  scenarios.unshift(scenario);
  if (scenarios.length > MAX_SCENARIOS) {
    scenarios.length = MAX_SCENARIOS;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scenarios));
  } catch {
    // localStorage full or unavailable
  }
  return scenario;
}

export function loadScenarios(): SavedScenario[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SavedScenario[];
  } catch {
    return [];
  }
}

export function deleteScenario(id: string): void {
  const scenarios = loadScenarios().filter((s) => s.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scenarios));
  } catch {
    // silent
  }
}

export function clearScenarios(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // silent
  }
}
