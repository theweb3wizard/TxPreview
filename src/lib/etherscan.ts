const API_KEY = process.env.NEXT_PUBLIC_ETHERSCAN_API_KEY || "";

function getBaseUrl(): string {
  const network = process.env.NEXT_PUBLIC_NETWORK || "sepolia";
  if (network === "mainnet" || network === "ethereum") return "https://api.etherscan.io/api";
  return `https://api-${network}.etherscan.io/api`;
}

export async function fetchABI(address: string): Promise<string> {
  if (!API_KEY) {
    throw new Error("Etherscan API key not set. Add NEXT_PUBLIC_ETHERSCAN_API_KEY to .env.local");
  }

  const url = `${getBaseUrl()}?module=contract&action=getabi&address=${address}&apikey=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.status !== "1") {
    if (data.result?.includes("Max rate limit reached")) {
      throw new Error("Etherscan rate limit reached. Wait a moment and try again.");
    }
    if (data.result?.includes("Contract source code not verified")) {
      throw new Error("Contract not verified on Etherscan. Paste the ABI manually.");
    }
    throw new Error(data.result || "Failed to fetch ABI from Etherscan.");
  }

  return data.result;
}
