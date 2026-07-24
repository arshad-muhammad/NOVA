import { NextRequest, NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";
import { TEAM_MEMBERS } from "@/src/constants/team";

export async function GET() {
  try {
    await initDatabase();
    const p = getPool();
    const [rows]: any = await p.query(`SELECT * FROM nova_team ORDER BY sort_order ASC, id ASC`);
    if (rows && rows.length > 0) {
      return NextResponse.json({ success: true, team: rows });
    }
    return NextResponse.json({ success: true, team: TEAM_MEMBERS });
  } catch (error) {
    return NextResponse.json({ success: true, team: TEAM_MEMBERS });
  }
}

export async function POST(req: NextRequest) {
  try {
    const member = await req.json();
    if (!member.id || !member.name || !member.role || !member.org) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
    }

    await initDatabase();
    const p = getPool();
    await p.query(
      `INSERT INTO nova_team (id, name, role, org, orgName, memberId, status, securityLevel, tagline, joined, image, imagePosition, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        member.id,
        member.name,
        member.role,
        member.org,
        member.orgName || (member.org === "sh" ? "KVGCE Sphere Hive" : "Microsoft Tech Club BITS Dubai"),
        member.memberId || (member.org === "sh" ? "sh" + Math.floor(Math.random() * 900 + 100) : "MTC" + Math.floor(Math.random() * 900 + 100)),
        member.status || "ACTIVE",
        member.securityLevel || "LEVEL 3",
        member.tagline || (member.org === "sh" ? "ROOT LAYER // EXECUTION PROTOCOL" : "COORDINATION NODE // GLOBAL BROADCAST"),
        member.joined || "AUG 2026",
        member.image || "https://res.cloudinary.com/dimxynois/image/upload/v1782832140/spherehive/team/yjgqsqpexur3bcwixamg.jpg",
        member.imagePosition || "center",
        member.sort_order ?? 99
      ]
    );

    return NextResponse.json({ success: true, message: "Team member created" });
  } catch (error) {
    return NextResponse.json({ success: false, message: (error as any)?.message || "Failed to create team member" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const member = await req.json();
    if (!member.id) {
      return NextResponse.json({ success: false, message: "Missing member id" }, { status: 400 });
    }

    await initDatabase();
    const p = getPool();
    await p.query(
      `UPDATE nova_team SET name=?, role=?, org=?, orgName=?, memberId=?, status=?, securityLevel=?, tagline=?, joined=?, image=?, imagePosition=?, sort_order=?
       WHERE id=?`,
      [
        member.name,
        member.role,
        member.org,
        member.orgName,
        member.memberId,
        member.status,
        member.securityLevel,
        member.tagline,
        member.joined,
        member.image,
        member.imagePosition,
        member.sort_order ?? 0,
        member.id
      ]
    );

    return NextResponse.json({ success: true, message: "Team member updated" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update member" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, message: "Missing id parameter" }, { status: 400 });
    }

    await initDatabase();
    const p = getPool();
    await p.query(`DELETE FROM nova_team WHERE id = ?`, [id]);

    return NextResponse.json({ success: true, message: "Team member deleted" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to delete team member" }, { status: 500 });
  }
}
