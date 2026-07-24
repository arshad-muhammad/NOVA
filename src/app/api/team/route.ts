import { NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";
import { TEAM_MEMBERS } from "@/src/constants/team";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    await initDatabase();
    const p = getPool();
    const [rows]: any = await p.query(`SELECT * FROM nova_team ORDER BY memberId ASC, sort_order ASC, id ASC`);
    
    if (rows && rows.length > 0) {
      return NextResponse.json({ success: true, team: rows }, {
        headers: { "Cache-Control": "no-store, max-age=0" }
      });
    }

    return NextResponse.json({ success: true, team: TEAM_MEMBERS });
  } catch (error) {
    return NextResponse.json({ success: true, team: TEAM_MEMBERS });
  }
}
