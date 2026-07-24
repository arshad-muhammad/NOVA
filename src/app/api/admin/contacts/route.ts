import { NextRequest, NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";

export async function GET() {
  try {
    await initDatabase();
    const p = getPool();
    const [rows]: any = await p.query(`SELECT * FROM nova_contacts ORDER BY id DESC`);
    return NextResponse.json({ success: true, contacts: rows || [] });
  } catch (error) {
    return NextResponse.json({ success: true, contacts: [] });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { id, status } = await req.json();
    if (!id || !status) {
      return NextResponse.json({ success: false, message: "Missing id or status" }, { status: 400 });
    }

    await initDatabase();
    const p = getPool();
    await p.query(`UPDATE nova_contacts SET status = ? WHERE id = ?`, [status, id]);

    return NextResponse.json({ success: true, message: "Contact status updated" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update status" }, { status: 500 });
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
    await p.query(`DELETE FROM nova_contacts WHERE id = ?`, [id]);

    return NextResponse.json({ success: true, message: "Contact submission deleted" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to delete submission" }, { status: 500 });
  }
}
