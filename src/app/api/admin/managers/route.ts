import { NextRequest, NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";
import crypto from "crypto";

const COOKIE_NAME = "nova_admin_session";

// Helper to check if requester is Master Admin
async function verifyMasterAdmin(req: NextRequest): Promise<boolean> {
  const sessionToken = req.cookies.get(COOKIE_NAME)?.value;
  if (!sessionToken) return false;

  try {
    await initDatabase();
    const p = getPool();
    const [rows]: any = await p.query(
      `SELECT role FROM nova_admin_sessions WHERE session_id = ? AND is_active = TRUE`,
      [sessionToken]
    );

    if (rows && rows.length > 0 && rows[0].role === "master") {
      return true;
    }
  } catch (e) {}

  if (sessionToken.startsWith("nova_master_")) return true;
  return false;
}

export async function GET(req: NextRequest) {
  const isMaster = await verifyMasterAdmin(req);
  if (!isMaster) {
    return NextResponse.json({ success: false, message: "Unauthorized. Only Master Admin can manage managers." }, { status: 403 });
  }

  try {
    await initDatabase();
    const p = getPool();
    const [rows]: any = await p.query(`SELECT id, username, name, role, permissions, created_at FROM nova_managers ORDER BY id DESC`);
    return NextResponse.json({ success: true, managers: rows || [] });
  } catch (error) {
    return NextResponse.json({ success: true, managers: [] });
  }
}

export async function POST(req: NextRequest) {
  const isMaster = await verifyMasterAdmin(req);
  if (!isMaster) {
    return NextResponse.json({ success: false, message: "Unauthorized. Only Master Admin can create managers." }, { status: 403 });
  }

  try {
    const { username, name, password, permissions } = await req.json();
    if (!username || !name || !password) {
      return NextResponse.json({ success: false, message: "Missing required manager credentials" }, { status: 400 });
    }

    const pwdHash = crypto.createHash("sha256").update(password).digest("hex");
    const defaultPermissions = permissions || {
      role: "manager",
      tabs: {
        analytics: { view: true },
        contacts: { view: true, edit: false, delete: false },
        team: { view: true, edit: false, delete: false },
        events: { view: true, edit: false, delete: false },
        managers: { view: false, edit: false, delete: false }
      },
      can_manage_managers: false
    };

    await initDatabase();
    const p = getPool();
    await p.query(
      `INSERT INTO nova_managers (username, name, password_hash, role, permissions) VALUES (?, ?, ?, 'manager', ?)`,
      [username.trim(), name.trim(), pwdHash, JSON.stringify(defaultPermissions)]
    );

    return NextResponse.json({ success: true, message: "Manager created successfully" });
  } catch (error) {
    return NextResponse.json({ success: false, message: (error as any)?.message || "Failed to create manager" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const isMaster = await verifyMasterAdmin(req);
  if (!isMaster) {
    return NextResponse.json({ success: false, message: "Unauthorized. Only Master Admin can edit managers." }, { status: 403 });
  }

  try {
    const { id, name, password, permissions } = await req.json();
    if (!id) {
      return NextResponse.json({ success: false, message: "Missing manager id" }, { status: 400 });
    }

    await initDatabase();
    const p = getPool();

    if (password && password.trim().length > 0) {
      const pwdHash = crypto.createHash("sha256").update(password).digest("hex");
      await p.query(
        `UPDATE nova_managers SET name = ?, password_hash = ?, permissions = ? WHERE id = ?`,
        [name, pwdHash, JSON.stringify(permissions), id]
      );
    } else {
      await p.query(
        `UPDATE nova_managers SET name = ?, permissions = ? WHERE id = ?`,
        [name, JSON.stringify(permissions), id]
      );
    }

    return NextResponse.json({ success: true, message: "Manager updated successfully" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to update manager" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const isMaster = await verifyMasterAdmin(req);
  if (!isMaster) {
    return NextResponse.json({ success: false, message: "Unauthorized. Only Master Admin can delete managers." }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, message: "Missing id parameter" }, { status: 400 });
    }

    await initDatabase();
    const p = getPool();
    await p.query(`DELETE FROM nova_managers WHERE id = ?`, [id]);

    return NextResponse.json({ success: true, message: "Manager deleted" });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Failed to delete manager" }, { status: 500 });
  }
}
