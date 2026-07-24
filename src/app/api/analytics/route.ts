import { NextRequest, NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { path, referrer } = await req.json();
    const userAgent = req.headers.get("user-agent") || "";
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "127.0.0.1";
    const ipHash = crypto.createHash("sha256").update(ip).digest("hex").substring(0, 16);

    try {
      await initDatabase();
      const p = getPool();
      await p.query(
        `INSERT INTO nova_analytics (path, ip_hash, user_agent, referrer) VALUES (?, ?, ?, ?)`,
        [path || "/", ipHash, userAgent, referrer || "Direct"]
      );
    } catch (e) {
      console.warn("Analytics insert fallback:", (e as any)?.message);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
