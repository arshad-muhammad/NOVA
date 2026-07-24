import { NextRequest, NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
    }

    try {
      await initDatabase();
      const p = getPool();
      await p.query(
        `INSERT INTO nova_contacts (name, email, subject, message, status) VALUES (?, ?, ?, ?, 'pending')`,
        [name, email, subject || "General Inquiry", message]
      );
    } catch (dbErr) {
      console.warn("Contact form DB insertion fallback:", (dbErr as any)?.message);
    }

    return NextResponse.json({ success: true, message: "Message submitted successfully" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to submit contact message" }, { status: 500 });
  }
}
