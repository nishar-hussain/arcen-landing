import { NextResponse } from "next/server";

const ALLOWED_METHODS = new Set([
  "getAccountInfo",
  "getBalance",
  "getBlockHeight",
  "getLatestBlockhash",
  "getMinimumBalanceForRentExemption",
  "getMultipleAccounts",
  "getSignatureStatus",
  "getSignatureStatuses",
  "getTokenAccountBalance",
  "getTokenAccountsByOwner",
  "sendTransaction",
]);

type JsonRpcRequest = {
  id?: string | number | null;
  jsonrpc?: string;
  method?: string;
  params?: unknown[];
};

export async function POST(request: Request) {
  let payload: JsonRpcRequest;
  try {
    payload = (await request.json()) as JsonRpcRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON-RPC request." }, { status: 400 });
  }

  if (payload.jsonrpc !== "2.0" || !payload.method || !ALLOWED_METHODS.has(payload.method) || !Array.isArray(payload.params)) {
    return NextResponse.json({ error: "Unsupported Solana RPC request." }, { status: 400 });
  }

  // Keep provider credentials server-only. Configure SOLANA_RPC_URL in Vercel
  // with an authenticated RPC endpoint for production.
  const rpcUrl = process.env.SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com";
  try {
    const upstream = await fetch(rpcUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: payload.id ?? 1, method: payload.method, params: payload.params }),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    const responseBody = await upstream.text();
    if (!upstream.ok) {
      console.error("[solana-rpc] upstream request failed", { method: payload.method, status: upstream.status });
      return NextResponse.json({ error: "Solana RPC provider is unavailable." }, { status: 502 });
    }
    return new NextResponse(responseBody, {
      status: 200,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    });
  } catch (error) {
    console.error("[solana-rpc] upstream request failed", { method: payload.method, message: error instanceof Error ? error.message : "unknown" });
    return NextResponse.json({ error: "Solana RPC provider is unavailable." }, { status: 502 });
  }
}
