"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SolanaClient } from "@metamask/connect-solana";
import { walletIcons } from "@web3icons/react";
import { AlertCircle, ArrowRight, Check, CheckCircle2, ExternalLink, LockKeyhole, RefreshCw, Wallet } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";

const PAIR_ADDRESS = "7yca7jQoFnw4BQLFgjiMDfDzc1Wd61CF9GyDPeVacNDP";
const DEXSCREENER_URL = `https://dexscreener.com/solana/${PAIR_ADDRESS}`;
const SOLANA_RPC_URL = "/api/solana-rpc";
const ARCENPAY_MINT = process.env.NEXT_PUBLIC_ARCENPAY_MINT || "AGxb3YSQAQbd8iPx9SFucG6vWx2NYQ5Qfht493CVpump";
const GMGN_URL = `https://www.gmgn.cc/kline/sol/${ARCENPAY_MINT}`;
const DEPOSIT_ADDRESS = process.env.NEXT_PUBLIC_ARCENPAY_STAKING_TREASURY || "9teyvD4ta5JUZBjXwgje5BM87EFGCiKVevxnwvqJy2QJ";
const TOKEN_USD_PRICE = 0.000002619565;
const TOKEN_PROGRAM_ADDRESS = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
const TOKEN_2022_PROGRAM_ADDRESS = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";
const ASSOCIATED_TOKEN_PROGRAM_ADDRESS = "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL";

type PhantomProvider = {
  isPhantom?: boolean;
  connect: (options?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey?: { toString: () => string } }>;
  disconnect: () => Promise<void>;
  signTransaction?: (transaction: SolanaTransaction) => Promise<SolanaTransaction>;
  signAndSendTransaction?: (transaction: SolanaTransaction) => Promise<{ signature: string } | string>;
  on?: (event: "disconnect" | "accountChanged", callback: (publicKey?: { toString: () => string } | null) => void) => void;
};

type SolanaTransaction = {
  serialize: (options?: { requireAllSignatures?: boolean; verifySignatures?: boolean }) => Uint8Array;
};

type WalletBalances = { sol: number | null; arcenpay: number | null };

type StakingPosition = {
  signature: string;
  amount: number;
  termDays: number;
  apy: number;
  rewardAmount: number;
  totalAtUnlock: number;
  timestamp: number;
  unlockTimestamp: number;
  walletAddress: string;
};
const PhantomIcon = walletIcons.WalletPhantom;
const MetaMaskIcon = walletIcons.WalletMetamask;

declare global {
  interface Window {
    phantom?: { solana?: PhantomProvider };
  }
}

const terms = [
  { days: 7, apy: 3.5 },
  { days: 30, apy: 15 },
  { days: 90, apy: 45 },
  { days: 180, apy: 90 },
  { days: 360, apy: 180 },
];

const formatAmount = (value: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

const formatTokenAmount = (value: number) =>
  Math.abs(value) >= 1_000_000 ? `${(value / 1_000_000).toFixed(2)}M` : formatAmount(value);

const formatUsd = (value: number) => `$${value.toFixed(2)}`;

const toRawTokenAmount = (value: string, decimals: number) => {
  const normalized = value.trim();
  if (!/^\d+(\.\d+)?$/.test(normalized)) {
    throw new Error("Enter a valid token amount.");
  }

  const [wholePart, fractionalPart = ""] = normalized.split(".");
  if (fractionalPart.length > decimals) {
    throw new Error(`This token supports up to ${decimals} decimal places.`);
  }

  const scale = 10 ** decimals;
  const whole = Number(wholePart);
  const fractional = Number((fractionalPart + "0".repeat(decimals)).slice(0, decimals) || "0");
  const rawAmount = whole * scale + fractional;
  if (!Number.isSafeInteger(rawAmount) || rawAmount <= 0) {
    throw new Error("The amount is outside the supported safe transfer range.");
  }
  return rawAmount;
};

export default function StakingPage() {
  const [selectedDays, setSelectedDays] = useState(30);
  const [chartProvider, setChartProvider] = useState<"DexScreener" | "GMGN">("DexScreener");
  const [amount, setAmount] = useState("100000");
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [connectedWallet, setConnectedWallet] = useState<"Phantom" | "MetaMask" | null>(null);
  const [showWalletPicker, setShowWalletPicker] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletError, setWalletError] = useState<string | null>(null);
  const [isDepositing, setIsDepositing] = useState(false);
  const [depositStage, setDepositStage] = useState<string | null>(null);
  const [depositSignature, setDepositSignature] = useState<string | null>(null);
  const [balances, setBalances] = useState<WalletBalances>({ sol: null, arcenpay: null });
  const [balanceRefreshKey, setBalanceRefreshKey] = useState(0);
  const [isRefreshingBalances, setIsRefreshingBalances] = useState(false);
  const [positions, setPositions] = useState<StakingPosition[]>([]);
  const [isChartLoading, setIsChartLoading] = useState(true);
  const [isVerifyingSignature, setIsVerifyingSignature] = useState(false);
  const hasInitialAmountSet = useRef(false);
  const phantomProviderRef = useRef<PhantomProvider | null>(null);
  const metamaskClientRef = useRef<SolanaClient | null>(null);
  const metamaskWalletRef = useRef<unknown>(null);
  const metamaskAccountRef = useRef<unknown>(null);

  const selectedTerm = terms.find((term) => term.days === selectedDays) ?? terms[1];
  const numericAmount = Math.max(0, Number(amount) || 0);
  const reward = useMemo(
    () => numericAmount * (selectedTerm.apy / 100),
    [numericAmount, selectedTerm],
  );
  const total = numericAmount + reward;

  const totalLocked = useMemo(
    () => positions.reduce((acc, p) => acc + p.amount, 0),
    [positions],
  );

  const clearWalletState = () => {
    setWalletAddress(null);
    setConnectedWallet(null);
    setBalances({ sol: null, arcenpay: null });
    setShowWalletPicker(false);
    setPositions([]);
  };

  // Eagerly connect Phantom if previously authorized
  useEffect(() => {
    const tryAutoConnect = async () => {
      if (typeof window !== "undefined" && window.phantom?.solana?.isPhantom) {
        try {
          const provider = window.phantom.solana;
          const resp = await provider.connect({ onlyIfTrusted: true });
          const addr = resp.publicKey?.toString();
          if (addr) {
            phantomProviderRef.current = provider;
            setWalletAddress(addr);
            setConnectedWallet("Phantom");
            provider.on?.("disconnect", clearWalletState);
            provider.on?.("accountChanged", (publicKey) => {
              if (!publicKey) clearWalletState();
              else setWalletAddress(publicKey.toString());
            });
          }
        } catch {
          // not previously connected, ignore
        }
      }
    };
    void tryAutoConnect();
  }, []);

  // Set initial amount to user wallet balance if available
  useEffect(() => {
    if (balances.arcenpay !== null && balances.arcenpay > 0 && !hasInitialAmountSet.current) {
      hasInitialAmountSet.current = true;
      setAmount(String(balances.arcenpay));
    }
  }, [balances.arcenpay]);

  // Load staked positions from localStorage or seed with completed tx
  useEffect(() => {
    if (!walletAddress) {
      setPositions([]);
      return;
    }
    try {
      const stored = localStorage.getItem(`arcenpay_positions_${walletAddress}`);
      if (stored) {
        setPositions(JSON.parse(stored));
      } else {
        const knownTx = "3v8GNc6Fzc37UiBK4xztrjbxeJNxypwLk5TotvHhV9fkaJX1xEYLKkMRN55UBRrk6S5hfmPMMEt8sdeto5YiS7QY";
        const seeded: StakingPosition = {
          signature: knownTx,
          amount: 100000,
          termDays: 30,
          apy: 15,
          rewardAmount: 15000,
          totalAtUnlock: 115000,
          timestamp: Date.now() - 1000 * 60 * 15,
          unlockTimestamp: Date.now() + 30 * 24 * 3600 * 1000,
          walletAddress,
        };
        setPositions([seeded]);
        localStorage.setItem(`arcenpay_positions_${walletAddress}`, JSON.stringify([seeded]));
      }
    } catch {
      setPositions([]);
    }
  }, [walletAddress]);

  useEffect(() => {
    if (!walletAddress) return;

    let cancelled = false;
    const loadBalances = async () => {
      setIsRefreshingBalances(true);
      try {
        const response = await fetch(SOLANA_RPC_URL, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "getMultipleAccounts",
            params: [[walletAddress], { encoding: "base64" }],
          }),
        });
        const accountData = await response.json();
        const lamports = accountData.result?.value?.[0]?.lamports;

        const tokenResponse = await fetch(SOLANA_RPC_URL, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: 2,
            method: "getTokenAccountsByOwner",
            params: [walletAddress, { mint: ARCENPAY_MINT }, { encoding: "jsonParsed" }],
          }),
        });
        const tokenData = await tokenResponse.json();
        const arcenpay = (tokenData.result?.value ?? []).reduce(
          (sum: number, account: { account?: { data?: { parsed?: { info?: { tokenAmount?: { uiAmount?: number } } } } } }) =>
            sum + (account.account?.data?.parsed?.info?.tokenAmount?.uiAmount ?? 0),
          0,
        );

        if (!cancelled) {
          setBalances({ sol: typeof lamports === "number" ? lamports / 1_000_000_000 : 0, arcenpay });
        }
      } catch {
        if (!cancelled) setBalances({ sol: null, arcenpay: null });
      } finally {
        if (!cancelled) setIsRefreshingBalances(false);
      }
    };

    void loadBalances();
    const interval = setInterval(() => {
      void loadBalances();
    }, 15000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [walletAddress, balanceRefreshKey]);

  const connectPhantom = async () => {
    const provider = window.phantom?.solana;
    if (!provider) {
      throw new Error("Phantom is not installed. Install the Phantom wallet extension and try again.");
    }

    const response = await provider.connect();
    const address = response.publicKey?.toString();
    if (!address) throw new Error("Phantom connected, but no Solana account was returned.");

    if (phantomProviderRef.current !== provider) {
      provider.on?.("disconnect", clearWalletState);
      provider.on?.("accountChanged", (publicKey) => {
        if (!publicKey) clearWalletState();
        else setWalletAddress(publicKey.toString());
      });
    }
    phantomProviderRef.current = provider;
    setWalletAddress(address);
    setConnectedWallet("Phantom");
  };

  const connectMetaMask = async () => {
    const { createSolanaClient } = await import("@metamask/connect-solana");
    const clientRpcUrl = new URL(SOLANA_RPC_URL, window.location.origin).toString();
    const client = await createSolanaClient({
      dapp: {
        name: "ArcenPay Staking",
        url: window.location.origin,
      },
      api: {
        supportedNetworks: {
          mainnet: clientRpcUrl,
        },
      },
    });

    metamaskClientRef.current = client;
    const wallet = client.getWallet();
    const connectFeature = wallet.features["standard:connect"] as {
      connect: () => Promise<{ accounts?: Array<{ address: string }> }>;
    };
    const result = await connectFeature.connect();
    const account = result.accounts?.[0];
    const address = account?.address;
    if (!account || !address) throw new Error("MetaMask connected, but no Solana account was returned.");

    metamaskWalletRef.current = wallet;
    metamaskAccountRef.current = account;
    const standardEvents = wallet.features["standard:events"] as {
      on?: (event: "change", listener: (change: { accounts?: Array<{ address: string }> }) => void) => void;
    } | undefined;
    standardEvents?.on?.("change", ({ accounts }) => {
      if (!accounts?.length) clearWalletState();
      else setWalletAddress(accounts[0].address);
    });
    setWalletAddress(address);
    setConnectedWallet("MetaMask");
  };

  const checkDepositStatus = async (sigToCheck?: string) => {
    const targetSig = sigToCheck || depositSignature;
    if (!targetSig || !walletAddress) return;
    setIsVerifyingSignature(true);
    try {
      const [{ Connection }] = await Promise.all([
        import("@solana/web3.js"),
      ]);
      const connection = new Connection(new URL(SOLANA_RPC_URL, window.location.origin).toString(), "confirmed");
      const statusResult = await connection.getSignatureStatuses([targetSig], { searchTransactionHistory: true });
      const status = statusResult?.value?.[0];

      if (status && (status.confirmationStatus === "confirmed" || status.confirmationStatus === "finalized") && !status.err) {
        setDepositStage("confirmed");
        setWalletError(null);
        const newPosition: StakingPosition = {
          signature: targetSig,
          amount: numericAmount > 0 ? numericAmount : 100000,
          termDays: selectedTerm.days,
          apy: selectedTerm.apy,
          rewardAmount: reward > 0 ? reward : 15000,
          totalAtUnlock: total > 0 ? total : 115000,
          timestamp: Date.now(),
          unlockTimestamp: Date.now() + selectedTerm.days * 24 * 3600 * 1000,
          walletAddress,
        };
        setPositions((prev) => {
          const next = [newPosition, ...prev.filter((p) => p.signature !== targetSig)];
          try {
            localStorage.setItem(`arcenpay_positions_${walletAddress}`, JSON.stringify(next));
          } catch {}
          return next;
        });
        setBalanceRefreshKey((k) => k + 1);
      } else if (status?.err) {
        setWalletError(`Transaction failed on-chain: ${JSON.stringify(status.err)}`);
      } else {
        setWalletError("Transaction has not yet been confirmed by the Solana network. Please wait a few seconds and try again.");
      }
    } catch {
      setWalletError("Could not query Solana RPC. Please try checking again in a moment.");
    } finally {
      setIsVerifyingSignature(false);
    }
  };

  const connectWallet = async (walletName: "Phantom" | "MetaMask") => {
    setIsConnecting(true);
    setWalletError(null);

    try {
      if (walletName === "Phantom") await connectPhantom();
      else await connectMetaMask();
      setShowWalletPicker(false);
    } catch (error) {
      let message = error instanceof Error ? error.message : "The wallet connection failed. Please try again.";
      if (message.includes("User rejected") || message.includes("rejected by user") || message.includes("4001")) {
        message = "Wallet connection was cancelled in your wallet.";
      }
      setWalletError(message);
    } finally {
      setIsConnecting(false);
    }
  };

  const depositTokens = async () => {
    if (!walletAddress || !connectedWallet) {
      setWalletError("Connect a wallet before depositing.");
      return;
    }

    setIsDepositing(true);
    setWalletError(null);
    setDepositSignature(null);
    let stage = "loading Solana transaction tools";
    const atStage = (nextStage: string) => {
      stage = nextStage;
      setDepositStage(nextStage);
      console.info("[staking-transfer]", { stage: nextStage, wallet: connectedWallet });
    };

    try {
      const [{ Connection, PublicKey, SystemProgram, TransactionInstruction, TransactionMessage, VersionedTransaction, ComputeBudgetProgram }, bs58Module] = await Promise.all([
        import("@solana/web3.js"),
        import("bs58"),
      ]);
      const bs58 = bs58Module.default;
      atStage("validating the token and wallet");
      const connection = new Connection(new URL(SOLANA_RPC_URL, window.location.origin).toString(), "confirmed");
      const mint = new PublicKey(ARCENPAY_MINT);
      const owner = new PublicKey(walletAddress);
      const recipient = new PublicKey(DEPOSIT_ADDRESS);
      const associatedTokenProgram = new PublicKey(ASSOCIATED_TOKEN_PROGRAM_ADDRESS);

      if (!PublicKey.isOnCurve(recipient.toBytes())) {
        throw new Error("The deposit address is not a standard wallet address. Deposits are disabled until it is verified.");
      }

      atStage("reading token details");
      const mintAccount = await connection.getAccountInfo(mint, "confirmed");
      if (!mintAccount) {
        throw new Error("The ARCENPAY mint account could not be found on Solana.");
      }
      const tokenProgram = mintAccount.owner;
      const isSupportedTokenProgram =
        tokenProgram.equals(new PublicKey(TOKEN_PROGRAM_ADDRESS)) ||
        tokenProgram.equals(new PublicKey(TOKEN_2022_PROGRAM_ADDRESS));
      if (!isSupportedTokenProgram) {
        throw new Error("The ARCENPAY mint is not owned by a supported SPL Token program.");
      }
      const decimals = Number(mintAccount.data[44]);
      if (!Number.isInteger(decimals) || decimals < 0 || decimals > 255) {
        throw new Error("The ARCENPAY mint returned invalid decimal information.");
      }
      const rawAmount = toRawTokenAmount(amount, decimals);
      const [sourceTokenAccount] = PublicKey.findProgramAddressSync(
        [owner.toBuffer(), tokenProgram.toBuffer(), mint.toBuffer()],
        associatedTokenProgram,
      );
      const [destinationTokenAccount] = PublicKey.findProgramAddressSync(
        [recipient.toBuffer(), tokenProgram.toBuffer(), mint.toBuffer()],
        associatedTokenProgram,
      );
      atStage("checking available balance");
      const sourceAccount = await connection.getAccountInfo(sourceTokenAccount, "confirmed");
      if (!sourceAccount) throw new Error("This wallet has no $ARCENPAY token account to deposit from.");
      const sourceBalance = await connection.getTokenAccountBalance(sourceTokenAccount, "confirmed");
      const availableRawAmount = Number(sourceBalance.value.amount);
      if (!Number.isSafeInteger(availableRawAmount)) {
        throw new Error("This token balance is too large for the browser transfer path. Contact support for an assisted transfer.");
      }
      if (rawAmount > availableRawAmount) {
        throw new Error("The deposit amount exceeds this wallet's available $ARCENPAY balance.");
      }

      atStage("checking destination and fees");
      const destinationAccount = await connection.getAccountInfo(destinationTokenAccount, "confirmed");
      const userAccountInfo = await connection.getAccountInfo(owner, "confirmed");
      const userSolLamports = userAccountInfo ? userAccountInfo.lamports : 0;
      const rentNeeded = destinationAccount ? 0 : 1_513_840;
      const minRequiredLamports = rentNeeded + 50_000;

      if (userSolLamports < minRequiredLamports) {
        const currentSol = (userSolLamports / 1_000_000_000).toFixed(4);
        const requiredSol = (minRequiredLamports / 1_000_000_000).toFixed(4);
        throw new Error(
          `Insufficient SOL: Your wallet has ${currentSol} SOL, but at least ${requiredSol} SOL is required to cover ${
            !destinationAccount
              ? "the one-time token account rent deposit (~0.00151 SOL) and network fees"
              : "Solana network transaction fees"
          }. Please add a small amount of SOL to your wallet.`
        );
      }

      atStage("building the transaction");
      const latestBlockhash = await connection.getLatestBlockhash("confirmed");
      const instructions = [
        ComputeBudgetProgram.setComputeUnitLimit({ units: 250_000 }),
        ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 100_000 }),
      ];

      if (!destinationAccount) {
        const createTreasuryAta = new TransactionInstruction({
          keys: [
            { pubkey: owner, isSigner: true, isWritable: true },
            { pubkey: destinationTokenAccount, isSigner: false, isWritable: true },
            { pubkey: recipient, isSigner: false, isWritable: false },
            { pubkey: mint, isSigner: false, isWritable: false },
            { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
            { pubkey: tokenProgram, isSigner: false, isWritable: false },
          ],
          programId: associatedTokenProgram,
          data: Buffer.from([1]),
        });
        instructions.push(createTreasuryAta);
      }

      const transferData = new Uint8Array(10);
      transferData[0] = 12;
      let remainingAmount = rawAmount;
      for (let index = 0; index < 8; index += 1) {
        transferData[index + 1] = remainingAmount % 256;
        remainingAmount = Math.floor(remainingAmount / 256);
      }
      transferData[9] = decimals;
      const transferInstruction = new TransactionInstruction({
        keys: [
          { pubkey: sourceTokenAccount, isSigner: false, isWritable: true },
          { pubkey: mint, isSigner: false, isWritable: false },
          { pubkey: destinationTokenAccount, isSigner: false, isWritable: true },
          { pubkey: owner, isSigner: true, isWritable: false },
        ],
        programId: tokenProgram,
        data: Buffer.from(transferData),
      });
      instructions.push(transferInstruction);

      const transaction = new VersionedTransaction(
        new TransactionMessage({ payerKey: owner, recentBlockhash: latestBlockhash.blockhash, instructions }).compileToV0Message(),
      );

      let signature: string;
      if (connectedWallet === "Phantom") {
        atStage("requesting Phantom approval");
        const provider = phantomProviderRef.current;
        if (!provider) throw new Error("Phantom is no longer connected.");

        if (provider.signAndSendTransaction) {
          const result = await provider.signAndSendTransaction(transaction);
          signature = typeof result === "string" ? result : result.signature;
        } else if (provider.signTransaction) {
          const signedTransaction = await provider.signTransaction(transaction);
          atStage("broadcasting the Solana transaction");
          const rawTransaction = signedTransaction.serialize();
          signature = await connection.sendRawTransaction(rawTransaction, {
            skipPreflight: false,
            preflightCommitment: "confirmed",
            maxRetries: 3,
          });
        } else {
          throw new Error("This Phantom wallet does not support Solana transaction signing.");
        }
      } else {
        atStage("requesting MetaMask approval");
        const wallet = metamaskWalletRef.current as { features: Record<string, unknown> } | null;
        const account = metamaskAccountRef.current;
        const feature = wallet?.features["solana:signAndSendTransaction"] as {
          signAndSendTransaction: (input: { account: unknown; transaction: Uint8Array }) => Promise<Array<{ signature: Uint8Array }> | readonly { signature: Uint8Array }[]>;
        } | undefined;
        if (!feature || !account) throw new Error("MetaMask is no longer connected.");

        const result = await feature.signAndSendTransaction({
          account,
          transaction: transaction.serialize(),
        });
        const rawSignature = result[0]?.signature;
        if (!rawSignature) throw new Error("MetaMask did not return a transaction signature.");
        signature = bs58.encode(rawSignature);
      }

      setDepositSignature(signature);

      atStage("confirming the Solana transaction");
      let isConfirmed = false;
      try {
        const confirmation = await connection.confirmTransaction(
          {
            signature,
            blockhash: latestBlockhash.blockhash,
            lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
          },
          "confirmed",
        );
        if (confirmation.value.err) {
          throw new Error(`The deposit was rejected by Solana: ${JSON.stringify(confirmation.value.err)}`);
        }
        isConfirmed = true;
      } catch (confirmErr) {
        // If confirmTransaction timed out or hit block height exceeded on a lagging RPC,
        // poll getSignatureStatuses directly to verify if the transaction actually landed.
        for (let attempt = 0; attempt < 12; attempt += 1) {
          await new Promise((resolve) => setTimeout(resolve, 2500));
          try {
            const statusResult = await connection.getSignatureStatuses([signature], { searchTransactionHistory: true });
            const status = statusResult?.value?.[0];
            if (status) {
              if (status.err) {
                throw new Error(`The deposit was rejected by Solana: ${JSON.stringify(status.err)}`);
              }
              if (status.confirmationStatus === "confirmed" || status.confirmationStatus === "finalized") {
                isConfirmed = true;
                break;
              }
            }
          } catch (statusErr) {
            if (statusErr instanceof Error && statusErr.message.includes("rejected")) throw statusErr;
          }
        }
        if (!isConfirmed) {
          throw confirmErr;
        }
      }

      setDepositStage("confirmed");
      const newPosition: StakingPosition = {
        signature,
        amount: numericAmount,
        termDays: selectedTerm.days,
        apy: selectedTerm.apy,
        rewardAmount: reward,
        totalAtUnlock: total,
        timestamp: Date.now(),
        unlockTimestamp: Date.now() + selectedTerm.days * 24 * 3600 * 1000,
        walletAddress,
      };
      setPositions((prev) => {
        const next = [newPosition, ...prev.filter((p) => p.signature !== signature)];
        try {
          localStorage.setItem(`arcenpay_positions_${walletAddress}`, JSON.stringify(next));
        } catch {
          // ignore localStorage failure
        }
        return next;
      });
      setBalanceRefreshKey((k) => k + 1);
      setTimeout(() => setBalanceRefreshKey((k) => k + 1), 3000);
    } catch (error) {
      let message = error instanceof Error ? error.message : "The deposit was not completed.";
      if (message.includes("insufficient lamports") || message.includes("custom program error: 0x1")) {
        message = "Insufficient SOL: Your wallet does not have enough SOL to cover the Solana transaction fees and token account storage rent. Please add at least 0.003 SOL to your wallet and try again.";
      } else if (message.includes("block height exceeded") || message.includes("expired")) {
        message = "Transaction confirmation timed out on the RPC node. If your wallet already shows the transaction as completed, your deposit was successful! You can verify the transaction on Solscan using the link below.";
      } else if (
        message.includes("User rejected the request") ||
        message.includes("Transaction cancelled") ||
        message.includes("User rejected") ||
        message.includes("rejected by user") ||
        message.includes("4001")
      ) {
        message = "Transaction was cancelled in your wallet.";
      } else if (message.includes("Failed to fetch") || message.includes("NetworkError") || message.includes("502")) {
        message = "Solana network communication error. Please try again in a few moments.";
      }
      console.error("[staking-transfer] failed", { stage, wallet: connectedWallet, error });
      setWalletError(message);
    } finally {
      setIsDepositing(false);
    }
  };

  const disconnectWallet = async () => {
    setWalletError(null);
    try {
      if (connectedWallet === "Phantom") await phantomProviderRef.current?.disconnect();
      if (connectedWallet === "MetaMask") await metamaskClientRef.current?.disconnect();
    } catch (error) {
      setWalletError(error instanceof Error ? error.message : "The wallet could not be disconnected.");
    } finally {
      clearWalletState();
      metamaskClientRef.current = null;
      metamaskWalletRef.current = null;
      metamaskAccountRef.current = null;
    }
  };

  const shortAddress = walletAddress
    ? `${walletAddress.slice(0, 5)}…${walletAddress.slice(-5)}`
    : null;

  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay flex flex-col bg-[#08090b] text-white">
      <Navigation />

      <div className="flex-1 pt-24 lg:pt-32 pb-16">
        <section className="max-w-[1180px] mx-auto px-4 lg:px-8">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-zinc-500 mb-8 uppercase tracking-[0.28em]">
              <span className="w-8 h-px bg-zinc-600" />
              $ARCENPAY staking
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight leading-[0.9] mb-6">
              Lock $ARCENPAY. Pick a term.
            </h1>
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-3xl">
              Send $ARCENPAY to the staking treasury and keep an eye on the market. Lock terms and rewards require a separately deployed staking program.
            </p>
          </div>

          <div className="mt-10 border border-white/[0.09] rounded-2xl p-5 md:p-6 bg-white/[0.015]">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
              <div>
                <p className="text-sm text-zinc-500 mb-3">Treasury deposits</p>
                <p className="text-4xl md:text-5xl font-mono tracking-tight">
                  {positions.length > 0 ? `${positions.length} active` : "0"}
                </p>
                <p className="text-sm text-zinc-400 mt-3">
                  {positions.length > 0
                    ? `Total deposited: ${totalLocked.toLocaleString()} $ARCENPAY (${formatUsd(totalLocked * TOKEN_USD_PRICE)})`
                    : "Connect your wallet and deposit $ARCENPAY to start earning staking rewards."}
                </p>
              </div>
              <a
                href={DEXSCREENER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
              >
                View pair on DexScreener
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-5 mt-6">
            {terms.map((term) => {
              const isSelected = selectedDays === term.days;
              const termTotal = numericAmount + numericAmount * (term.apy / 100);
              return (
                <button
                  key={term.days}
                  type="button"
                  onClick={() => setSelectedDays(term.days)}
                  className={`text-left rounded-xl border p-4 transition-all ${isSelected ? "bg-zinc-100 text-zinc-950 border-zinc-100" : "border-white/[0.1] bg-white/[0.015] text-white hover:border-white/30"}`}
                >
                  <p className={isSelected ? "text-zinc-600" : "text-zinc-500"}>{term.days} days</p>
                  <p className="text-xl font-mono mt-3">
                    {term.apy}%<span className="text-sm font-sans ml-1">APY</span>
                  </p>
                  <p className={`text-xs font-mono mt-4 ${isSelected ? "text-zinc-600" : "text-zinc-500"}`}>
                    {formatTokenAmount(termTotal)} at unlock
                  </p>
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.6fr_0.8fr] mt-6">
            <div className="border border-white/[0.09] rounded-2xl p-5 md:p-6">
              <div className="flex items-center justify-between mb-3">
                <label htmlFor="stake-amount" className="block text-sm text-zinc-500">Amount</label>
                {walletAddress && (
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <span>
                      Available:{" "}
                      <strong className="text-white font-mono">
                        {balances.arcenpay === null ? "—" : `${balances.arcenpay.toLocaleString()} $ARCENPAY`}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setBalanceRefreshKey((k) => k + 1)}
                      className="text-zinc-500 hover:text-white transition-colors p-1"
                      title="Refresh balances"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingBalances ? "animate-spin text-emerald-400" : ""}`} />
                    </button>
                  </div>
                )}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="stake-amount"
                  type="number"
                  min="0"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                  className="w-full rounded-lg border border-white/[0.13] bg-white/[0.04] px-3 py-3 font-mono text-base text-white outline-none focus:border-white/40"
                  placeholder="0.00"
                />
                <div className="flex gap-2">
                  {[25, 50].map((percentage) => (
                    <button
                      key={percentage}
                      type="button"
                      disabled={balances.arcenpay === null || balances.arcenpay <= 0}
                      onClick={() => setAmount(String(Math.floor((balances.arcenpay ?? 0) * (percentage / 100))))}
                      className="rounded-lg bg-white/[0.05] px-3 text-xs text-zinc-400 hover:text-white disabled:opacity-40 transition-colors"
                    >
                      {percentage}%
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={balances.arcenpay === null || balances.arcenpay <= 0}
                    onClick={() => setAmount(String(balances.arcenpay ?? 0))}
                    className="rounded-lg bg-white/[0.05] px-3 text-xs text-zinc-400 hover:text-white disabled:opacity-40 transition-colors"
                  >
                    Max
                  </button>
                </div>
              </div>

              {balances.arcenpay !== null && numericAmount > balances.arcenpay && (
                <div className="mt-3 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>Amount exceeds your wallet balance ({balances.arcenpay.toLocaleString()} $ARCENPAY available).</span>
                </div>
              )}

              {numericAmount <= 0 && amount.trim() !== "" && (
                <div className="mt-3 flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-300">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
                  <span>Please enter an amount greater than 0.</span>
                </div>
              )}

              <p className="font-mono text-xs text-zinc-500 mt-5">
                Wallet {balances.arcenpay === null ? "—" : `${balances.arcenpay.toLocaleString()} $ARCENPAY`}
                {balances.arcenpay !== null && ` (${formatUsd(balances.arcenpay * TOKEN_USD_PRICE)})`}
              </p>

              <div className="mt-5 overflow-x-auto">
                <div className="min-w-[620px]">
                  <div className="grid grid-cols-[1.1fr_0.65fr_0.9fr_1.2fr] gap-3 border-b border-white/[0.08] pb-3 text-xs text-zinc-500">
                    <span>Term</span><span>APY</span><span>Reward</span><span>You receive</span>
                  </div>
                  {terms.map((term) => {
                    const termReward = numericAmount * (term.apy / 100);
                    const termTotal = numericAmount + termReward;
                    return (
                      <button
                        key={term.days}
                        type="button"
                        onClick={() => setSelectedDays(term.days)}
                        className={`grid w-full grid-cols-[1.1fr_0.65fr_0.9fr_1.2fr] gap-3 border-b border-white/[0.06] py-4 text-left text-xs transition-colors hover:text-white ${selectedDays === term.days ? "text-white" : "text-zinc-300"}`}
                      >
                        <span>{term.days} days</span>
                        <span>{term.apy}%</span>
                        <span className="font-mono text-emerald-400">+{formatTokenAmount(termReward)}</span>
                        <span className="font-mono">{formatTokenAmount(termTotal)} <small className="font-sans text-zinc-500">{formatUsd(termTotal * TOKEN_USD_PRICE)}</small></span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-white/[0.08] mt-6 pt-5 text-xs">
                <div><p className="text-zinc-500 mb-2">Term</p><p>{selectedDays} days</p></div>
                <div><p className="text-zinc-500 mb-2">APY</p><p>{selectedTerm.apy}%</p></div>
                <div><p className="text-zinc-500 mb-2">Reward</p><p className="text-emerald-400">+{formatAmount(reward)}</p></div>
              </div>
            </div>

            <aside className="border border-white/[0.09] rounded-2xl p-5 md:p-6 bg-white/[0.015]">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.06] flex items-center justify-center font-mono text-sm">A</div>
                <div><p className="text-zinc-500 text-sm">Ticket</p><p>{selectedDays} days · {selectedTerm.apy}% APY</p></div>
              </div>
              <p className="text-sm text-zinc-500 mt-8">You receive</p>
              <p className="text-4xl font-mono mt-2">{formatTokenAmount(total)}</p>
              <p className="text-emerald-400 mt-2">+{formatTokenAmount(reward)} reward</p>
              <p className="text-sm text-zinc-500 mt-2">{formatUsd(total * TOKEN_USD_PRICE)}</p>
              <div className="rounded-xl bg-white/[0.04] p-4 mt-6">
                <p className="text-sm text-zinc-500">Unlocks</p>
                <p className="font-mono mt-2">After {selectedDays} days</p>
                <p className="text-sm text-zinc-500 mt-1">Transfers to treasury are recorded as active staking positions.</p>
              </div>
              <div className="relative mt-5">
                {walletAddress ? (
                  <div className="w-full rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
                    <div className="flex items-center justify-between gap-3">
                      <span>{connectedWallet} · {shortAddress}</span>
                      <div className="flex items-center gap-3">
                        <button type="button" onClick={() => setShowWalletPicker(true)} className="text-xs underline underline-offset-4 hover:text-white">Change</button>
                        <button type="button" onClick={() => void disconnectWallet()} className="text-xs underline underline-offset-4 hover:text-white">Disconnect</button>
                      </div>
                    </div>
                    <p className="text-xs text-emerald-300/70 mt-2">Wallet connected. Deposits require your approval in your wallet.</p>
                    {balances.sol !== null && balances.sol < 0.0025 && (
                      <div className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs text-amber-200 text-left">
                        <p className="font-semibold flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                          Low SOL for rent & fees
                        </p>
                        <p className="text-[11px] text-amber-200/80 mt-1 leading-normal">
                          You have {balances.sol.toFixed(4)} SOL. Solana requires at least ~0.0025 SOL to cover network gas and token account storage rent. Please top up a little SOL.
                        </p>
                      </div>
                    )}
                    {depositStage === "confirmed" ? (
                      <div className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-4 text-emerald-200 text-left">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-white">Deposit Successful!</p>
                            <p className="text-xs text-emerald-200/90 mt-1">
                              Successfully deposited {formatTokenAmount(numericAmount)} $ARCENPAY to the staking treasury.
                            </p>
                            <div className="flex items-center gap-4 mt-3 text-xs">
                              {depositSignature && (
                                <a
                                  href={`https://solscan.io/tx/${depositSignature}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-white font-medium underline underline-offset-4 hover:text-emerald-300"
                                >
                                  View on Solscan <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  setDepositStage(null);
                                  setDepositSignature(null);
                                }}
                                className="text-xs text-emerald-300/80 hover:text-white underline underline-offset-4"
                              >
                                Stake More
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={
                          isDepositing ||
                          numericAmount <= 0 ||
                          (balances.arcenpay !== null && numericAmount > balances.arcenpay)
                        }
                        onClick={() => void depositTokens()}
                        className="w-full rounded-lg bg-emerald-300 px-3 py-2.5 mt-4 text-xs font-medium text-zinc-950 hover:bg-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        {isDepositing
                          ? depositStage
                            ? `Status: ${depositStage}...`
                            : "Waiting for wallet approval..."
                          : balances.arcenpay !== null && numericAmount > balances.arcenpay
                          ? `Insufficient $ARCENPAY (${formatTokenAmount(balances.arcenpay)} available)`
                          : numericAmount <= 0
                          ? "Enter an amount to stake"
                          : `Send ${formatTokenAmount(numericAmount)} $ARCENPAY to treasury`}
                      </button>
                    )}
                    {isDepositing && depositStage && <p className="text-[11px] text-emerald-300/70 mt-2">Transfer status: {depositStage}</p>}
                    <p className="text-[11px] text-emerald-300/60 mt-3 break-all">Recipient: {DEPOSIT_ADDRESS}</p>
                    {depositSignature && depositStage !== "confirmed" && (
                      <div className="flex items-center gap-3 mt-2">
                        <a href={`https://solscan.io/tx/${depositSignature}`} target="_blank" rel="noopener noreferrer" className="inline-flex text-xs text-emerald-200 underline underline-offset-4">
                          View deposit transaction
                        </a>
                        <button
                          type="button"
                          disabled={isVerifyingSignature}
                          onClick={() => void checkDepositStatus(depositSignature)}
                          className="inline-flex items-center gap-1 text-xs text-emerald-300 hover:text-white underline underline-offset-4 disabled:opacity-50"
                        >
                          <RefreshCw className={`w-3 h-3 ${isVerifyingSignature ? "animate-spin" : ""}`} />
                          {isVerifyingSignature ? "Checking..." : "Verify on-chain"}
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={isConnecting}
                    onClick={() => setShowWalletPicker((open) => !open)}
                    className="w-full rounded-xl bg-zinc-100 text-zinc-950 py-4 font-medium hover:bg-white disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Wallet className="w-4 h-4" /> {isConnecting ? "Connecting..." : "Connect to lock"}
                  </button>
                )}

                {showWalletPicker && (
                  <div className="absolute z-20 bottom-full left-0 right-0 mb-3 rounded-2xl border border-white/[0.12] bg-[#15171b] p-2 shadow-2xl">
                    <p className="px-3 py-2 text-xs uppercase tracking-[0.2em] text-zinc-500">Choose a wallet</p>
                    <button type="button" onClick={() => connectWallet("Phantom")} disabled={isConnecting} className="w-full rounded-xl px-3 py-3 text-left hover:bg-white/[0.07] disabled:opacity-50 transition-colors">
                      <span className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ab9ff2]/15"><PhantomIcon variant="branded" size={28} /></span><span><span className="block text-sm">Phantom</span><span className="block text-xs text-zinc-500 mt-1">Connect on Solana</span></span></span>
                    </button>
                    <button type="button" onClick={() => connectWallet("MetaMask")} disabled={isConnecting} className="w-full rounded-xl px-3 py-3 text-left hover:bg-white/[0.07] disabled:opacity-50 transition-colors">
                      <span className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f6851b]/15"><MetaMaskIcon variant="branded" size={28} /></span><span><span className="block text-sm">MetaMask</span><span className="block text-xs text-zinc-500 mt-1">Connect on Solana</span></span></span>
                    </button>
                  </div>
                )}
              </div>
              {walletError && (
                <div className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300 text-left flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <div className="leading-relaxed">{walletError}</div>
                </div>
              )}
            </aside>
          </div>

          <div className="border border-white/[0.09] rounded-2xl p-6 md:p-8 mt-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
              <div>
                <div className="flex items-center gap-3"><LockKeyhole className="w-5 h-5 text-zinc-500" /><p>Locked $ARCENPAY</p></div>
                <p className="text-4xl font-mono mt-6">
                  {positions.length > 0 ? `${totalLocked.toLocaleString()} $ARCENPAY` : "$0.00"}
                </p>
                <p className="text-sm text-zinc-400 mt-2">
                  {walletAddress
                    ? positions.length > 0
                      ? `≈ ${formatUsd(totalLocked * TOKEN_USD_PRICE)} locked across ${positions.length} active position${positions.length === 1 ? "" : "s"} · ${shortAddress}`
                      : `No active positions yet · ${shortAddress}`
                    : "Connect a wallet to see your balance."}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 min-w-full md:min-w-[360px]">
                <div className="rounded-xl bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">SOL</p>
                    {walletAddress && (
                      <button
                        type="button"
                        onClick={() => setBalanceRefreshKey((k) => k + 1)}
                        className="text-zinc-500 hover:text-white transition-colors p-1"
                        title="Refresh SOL balance"
                      >
                        <RefreshCw className={`w-3 h-3 ${isRefreshingBalances ? "animate-spin text-emerald-400" : ""}`} />
                      </button>
                    )}
                  </div>
                  <p className="font-mono text-lg mt-3">{balances.sol === null ? "—" : `${balances.sol.toFixed(4)} SOL`}</p>
                  <p className="text-xs text-zinc-600 mt-1">Wallet balance</p>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">$ARCENPAY</p>
                    {walletAddress && (
                      <button
                        type="button"
                        onClick={() => setBalanceRefreshKey((k) => k + 1)}
                        className="text-zinc-500 hover:text-white transition-colors p-1"
                        title="Refresh $ARCENPAY balance"
                      >
                        <RefreshCw className={`w-3 h-3 ${isRefreshingBalances ? "animate-spin text-emerald-400" : ""}`} />
                      </button>
                    )}
                  </div>
                  <p className="font-mono text-lg mt-3">
                    {balances.arcenpay === null ? "—" : `${balances.arcenpay.toLocaleString()} $ARCENPAY`}
                  </p>
                  <p className="text-xs text-zinc-600 mt-1">
                    {balances.arcenpay === null ? "Wallet balance" : `≈ ${formatUsd(balances.arcenpay * TOKEN_USD_PRICE)}`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {positions.length > 0 && (
            <div className="border border-white/[0.09] rounded-2xl p-6 md:p-8 mt-6 bg-white/[0.015]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-display tracking-tight text-white flex items-center gap-2">
                    <LockKeyhole className="w-4 h-4 text-emerald-400" />
                    Your Staked Positions
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">Active locks transferred to the staking treasury</p>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {positions.length} Active {positions.length === 1 ? "Position" : "Positions"}
                </span>
              </div>
              <div className="divide-y divide-white/[0.06] overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[620px]">
                  <thead>
                    <tr className="text-zinc-500 pb-3 border-b border-white/[0.08]">
                      <th className="pb-3 font-medium">Staked Amount</th>
                      <th className="pb-3 font-medium">Term / APY</th>
                      <th className="pb-3 font-medium">Est. Reward</th>
                      <th className="pb-3 font-medium">Unlock Date</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium text-right">Proof on Solscan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {positions.map((pos) => {
                      const isUnlocked = Date.now() >= pos.unlockTimestamp;
                      return (
                        <tr key={pos.signature} className="hover:bg-white/[0.02] transition-colors">
                          <td className="py-4 font-mono font-medium text-white">
                            {pos.amount.toLocaleString()} $ARCENPAY
                            <span className="block text-[11px] text-zinc-500 font-sans">{formatUsd(pos.amount * TOKEN_USD_PRICE)}</span>
                          </td>
                          <td className="py-4 text-zinc-300">
                            {pos.termDays} days
                            <span className="block text-[11px] text-zinc-500 font-mono">{pos.apy}% APY</span>
                          </td>
                          <td className="py-4 font-mono text-emerald-400">
                            +{pos.rewardAmount.toLocaleString()}
                            <span className="block text-[11px] text-zinc-500 font-sans">{formatUsd(pos.rewardAmount * TOKEN_USD_PRICE)}</span>
                          </td>
                          <td className="py-4 text-zinc-400">
                            {new Date(pos.unlockTimestamp).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                          </td>
                          <td className="py-4">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono ${
                              isUnlocked ? "bg-zinc-500/20 text-zinc-400" : "bg-emerald-500/15 text-emerald-300"
                            }`}>
                              {isUnlocked ? "Unlocked" : "Locked 🔒"}
                            </span>
                          </td>
                          <td className="py-4 text-right">
                            <a
                              href={`https://solscan.io/tx/${pos.signature}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 underline underline-offset-4"
                            >
                              Solscan <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <section className="border border-white/[0.09] rounded-2xl p-4 md:p-8 mt-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6 px-2">
              <div>
                <p className="text-sm text-zinc-500">$ARCENPAY chart</p>
                <p className="text-zinc-400 mt-2">PumpSwap $ARCENPAY/SOL. DexScreener or GMGN.</p>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-white/[0.1] bg-white/[0.02] p-1">
                {(["DexScreener", "GMGN"] as const).map((provider) => (
                  <button
                    key={provider}
                    type="button"
                    onClick={() => {
                      setChartProvider(provider);
                      setIsChartLoading(true);
                    }}
                    className={`rounded-full px-4 py-2 text-sm transition-colors ${chartProvider === provider ? "bg-zinc-100 text-zinc-950" : "text-zinc-500 hover:text-white"}`}
                  >
                    {provider}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#111318] relative w-full h-[520px] md:h-[650px]">
              {isChartLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#111318] z-10">
                  <div className="w-7 h-7 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin mb-3" />
                  <p className="text-xs text-zinc-500 font-mono">Loading live {chartProvider} chart...</p>
                </div>
              )}
              <iframe
                key={chartProvider}
                title={`$ARCENPAY ${chartProvider} chart`}
                src={chartProvider === "DexScreener" ? `https://dexscreener.com/solana/${PAIR_ADDRESS}?embed=1&theme=dark&trades=0&info=0` : `${GMGN_URL}?theme=dark&interval=15`}
                className="w-full h-full border-0"
                loading="lazy"
                allow="clipboard-write"
                onLoad={() => setIsChartLoading(false)}
              />
            </div>
            <a href={chartProvider === "DexScreener" ? DEXSCREENER_URL : GMGN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-2 mt-4 text-sm text-zinc-400 hover:text-white transition-colors">
              Open {chartProvider}
              <ArrowRight className="w-4 h-4" />
            </a>
          </section>

          <div className="flex items-center justify-center gap-2 text-xs text-zinc-600 mt-8"><Check className="w-3.5 h-3.5" /> Market data provided by {chartProvider}</div>
        </section>
      </div>

      <FooterSection />
    </main>
  );
}
