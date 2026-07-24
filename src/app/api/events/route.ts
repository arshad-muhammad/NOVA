import { NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    await initDatabase();
    const p = getPool();
    const [rows]: any = await p.query(`SELECT * FROM nova_events ORDER BY created_at DESC, id ASC`);
    
    return NextResponse.json({ success: true, events: rows || [] }, {
      headers: { "Cache-Control": "no-store, max-age=0" }
    });
  } catch (error) {
    return NextResponse.json({ success: true, events: [] });
  }
}
