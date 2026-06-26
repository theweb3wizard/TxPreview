"use client";

import { useState, useCallback } from "react";
import type { TxInput, InputMode } from "@/lib/types";
import { isValidHex, getFunctionSelectors, encodeFunctionData } from "@/lib/ethers-utils";
import { parseEther } from "ethers";
import { fetchABI } from "@/lib/etherscan";

export function useTxInput() {
  const [mode, setMode] = useState<InputMode>("paste");
  const [rawTx, setRawTx] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [fromAddress, setFromAddress] = useState("");
  const [txValue, setTxValue] = useState("");
  const [contractAddress, setContractAddress] = useState("");
  const [abiJson, setAbiJson] = useState("");
  const [selectedFunction, setSelectedFunction] = useState("");
  const [functionParams, setFunctionParams] = useState<Record<string, string>>({});
  const [validationError, setValidationError] = useState<string | null>(null);
  const [fetchingAbi, setFetchingAbi] = useState(false);

  const abiFunctions = abiJson ? getFunctionSelectors(abiJson) : [];
  const currentFunc = abiFunctions.find((f) => f.name === selectedFunction);

  const handleFetchAbi = useCallback(async () => {
    if (!contractAddress.trim() || !isValidHex(contractAddress.trim())) {
      setValidationError("Enter a valid contract address first.");
      return;
    }
    setFetchingAbi(true);
    setValidationError(null);
    try {
      const abi = await fetchABI(contractAddress.trim());
      setAbiJson(abi);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to fetch ABI.";
      setValidationError(msg);
    } finally {
      setFetchingAbi(false);
    }
  }, [contractAddress]);

  const buildTx = useCallback((): TxInput | null => {
    setValidationError(null);

    if (mode === "paste") {
      if (!toAddress.trim()) {
        setValidationError("Enter a destination address (0x...).");
        return null;
      }
      if (!isValidHex(toAddress.trim())) {
        setValidationError("Not a valid address (must start with 0x).");
        return null;
      }

      const tx: TxInput = { to: toAddress.trim() };

      if (fromAddress.trim() && isValidHex(fromAddress.trim())) {
        tx.from = fromAddress.trim();
      }

      if (txValue.trim()) {
        const val = txValue.trim();
        if (!/^\d+(\.\d+)?$/.test(val)) {
          setValidationError("Invalid ETH value. Enter a number (e.g. 0.01).");
          return null;
        }
        try {
          tx.value = parseEther(val).toString();
        } catch {
          setValidationError("Invalid ETH value.");
          return null;
        }
      }

      if (rawTx.trim()) {
        if (!isValidHex(rawTx.trim())) {
          setValidationError("Calldata is not valid hex (must start with 0x).");
          return null;
        }
        tx.data = rawTx.trim();
      }

      return tx;
    }

    if (mode === "build") {
      if (!contractAddress.trim() || !isValidHex(contractAddress.trim())) {
        setValidationError("Enter a valid contract address (0x...).");
        return null;
      }
      if (!abiJson.trim()) {
        setValidationError("Paste the contract ABI.");
        return null;
      }
      if (!selectedFunction) {
        setValidationError("Select a function.");
        return null;
      }

      try {
        const params = currentFunc?.inputs.map((input) => {
          const val = functionParams[input.name] ?? "";
          if (!val) {
            throw new Error(`Missing parameter: ${input.name} (${input.type})`);
          }
          return coerceParam(input.type, val);
        });

        if (!params) {
          setValidationError("Could not parse function parameters.");
          return null;
        }

        const data = encodeFunctionData(abiJson, selectedFunction, params);
        const tx: TxInput = {
          to: contractAddress.trim(),
          data,
          functionName: selectedFunction,
          abi: abiJson,
          params: functionParams,
        };
        if (fromAddress.trim() && isValidHex(fromAddress.trim())) {
          tx.from = fromAddress.trim();
        }
        return tx;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to build transaction.";
        setValidationError(message);
        return null;
      }
    }

    return null;
  }, [mode, rawTx, toAddress, fromAddress, txValue, contractAddress, abiJson, selectedFunction, functionParams, currentFunc]);

  const setParam = useCallback((name: string, value: string) => {
    setFunctionParams((prev) => ({ ...prev, [name]: value }));
  }, []);

  const resetForm = useCallback(() => {
    setRawTx("");
    setToAddress("");
    setFromAddress("");
    setTxValue("");
    setContractAddress("");
    setAbiJson("");
    setSelectedFunction("");
    setFunctionParams({});
    setValidationError(null);
  }, []);

  return {
    mode, setMode,
    rawTx, setRawTx,
    toAddress, setToAddress,
    fromAddress, setFromAddress,
    txValue, setTxValue,
    contractAddress, setContractAddress,
    abiJson, setAbiJson,
    selectedFunction, setSelectedFunction,
    functionParams, setParam,
    validationError, setValidationError,
    fetchingAbi,
    abiFunctions, currentFunc,
    buildTx, resetForm,
    handleFetchAbi,
  };
}

function coerceParam(type: string, value: string): unknown {
  if (type === "bool") {
    if (value.toLowerCase() === "true") return true;
    if (value.toLowerCase() === "false") return false;
    throw new Error(`Expected boolean, got "${value}"`);
  }
  if (type.startsWith("uint") || type.startsWith("int")) {
    if (!/^\d+$/.test(value)) {
      throw new Error(`Expected integer, got "${value}"`);
    }
    return BigInt(value);
  }
  if (type.startsWith("address")) {
    return value;
  }
  if (type.startsWith("bytes")) {
    if (!value.startsWith("0x")) {
      return `0x${value}`;
    }
    return value;
  }
  if (type === "string") {
    return value;
  }
  return value;
}
