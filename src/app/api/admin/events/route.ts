import { NextRequest, NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";

export async function GET() {
  try {
    await initDatabase();
    const p = getPool();
    const [rows]: any = await p.query(`SELECT * FROM nova_events ORDER BY created_at DESC, id ASC`);
    return NextResponse.json({ success: true, events: rows || [] });
  } catch (error) {
    return NextResponse.json({ success: true, events: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const ev = await req.json();
    if (!ev.id || !ev.title || !ev.track_id) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
    }

    await initDatabase();
    const p = getPool();
    await p.query(
      `INSERT INTO nova_events (id, track_id, title, event_date, location, format, is_locked, description, registration_link, ps_link)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        ev.id,
        ev.track_id,
        ev.title,
        ev.event_date || "",
        ev.location || "",
        ev.format || "Roadshow",
        ev.is_locked ? 1 : 0,
        ev.description || "",
        ev.registration_link || "",
        ev.ps_link || ""
      ]
    );

    return NextResponse.json({ success: true, message: "Event created" });
  } catch (error) {
    return NextResponse.json({ success: false, message: (error as any)?.message || "Failed to create event" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const ev = await req.json();
    if (!ev.id) {
      return NextResponse.json({ success: false, message: "Missing event id" }, { status: 400 });
    }

    await initDatabase();
    const p = getPool();
    await p.query(
      `UPDATE nova_events SET track_id=?, title=?, event_date=?, location=?, format=?, is_locked=?, description=?, registration_link=?, ps_link=?
       WHERE id=?`,
      [
        ev.track_id,
        ev.title,
        ev.event_date,
        ev.location,
        ev.format,
        ev.is_locked ? 1 : 0,
        ev.description,
        ev.registration_link || "",
        ev.ps_link || "",
        ev.id
      ]
    );

    return NextResponse.json({ success: true, message: "Event updated" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update event" }, { status: 500 });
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
    await p.query(`DELETE FROM nova_events WHERE id = ?`, [id]);

    return NextResponse.json({ success: true, message: "Event deleted" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to delete event" }, { status: 500 });
  }
}
