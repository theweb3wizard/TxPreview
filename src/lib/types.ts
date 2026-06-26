export interface TxInput {
  from?: string;
  to: string;
  value?: string;
  data?: string;
  functionName?: string;
  abi?: string;
  params?: Record<string, string>;
}

export interface AssetChange {
  assetType: "NATIVE" | "ERC20" | "ERC721" | "ERC1155";
  from: string;
  to: string;
  amount?: string;
  contractAddress?: string;
  tokenId?: string;
  decimals?: number;
  symbol?: string;
  logo?: string;
}

export interface SimulateAssetChangesResult {
  changes: AssetChange[];
  gasUsed: string;
  error?: string;
}

export interface DecodedEvent {
  name: string;
  signature: string;
  args: Record<string, string>;
}

export interface SimulateExecutionResult {
  logs: DecodedEvent[];
  gasUsed: string;
  status: "0x0" | "0x1";
  returnData?: string;
  error?: string;
}

export interface SimulationResult {
  assetChanges: SimulateAssetChangesResult;
  execution: SimulateExecutionResult;
  timestamp: number;
}

export type RiskSeverity = "critical" | "warning" | "safe";

export interface Risk {
  severity: RiskSeverity;
  message: string;
  dismissible?: boolean;
}

export interface SavedScenario {
  id: string;
  tx: TxInput;
  result: SimulationResult;
  timestamp: number;
  label: string;
}

export interface SimulationState {
  loading: boolean;
  result: SimulationResult | null;
  error: string | null;
  warnings: Risk[];
}

export type InputMode = "paste" | "build";

export interface TokenInfo {
  symbol: string;
  decimals: number;
  logo?: string;
}
