import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export async function GET() { return NextResponse.json({ ok: true, app: "NEXUS Capital Hunter", mode: "safe-preview", message: "API online · no external claims executed", timestamp: new Date().toISOString(), capabilities: { watchOnlyWallets: true, rewardLedger: "planned", automaticClaims: "provider-allowlist-only", captchaBypass: false, privateKeyStorage: false } }); }
