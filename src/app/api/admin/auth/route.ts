import { NextRequest, NextResponse } from "next/server";
import { getPool, initDatabase } from "@/src/lib/db";
import crypto from "crypto";

const MASTER_KEY = process.env.ADMIN_MASTER_KEY || "noor";
const COOKIE_NAME = "nova_admin_session";

// Full master permissions template
const MASTER_PERMISSIONS = {
  role: "master",
  tabs: {
    analytics: { view: true },
    contacts: { view: true, edit: true, delete: true },
    team: { view: true, edit: true, delete: true },
    events: { view: true, edit: true, delete: true },
    managers: { view: true, edit: true, delete: true }
  },
  can_manage_managers: true
};

// Check session
export async function GET(req: NextRequest) {
  try {
    await initDatabase();
    const sessionToken = req.cookies.get(COOKIE_NAME)?.value;
    if (!sessionToken) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const p = getPool();
    const [rows]: any = await p.query(
      `SELECT * FROM nova_admin_sessions WHERE session_id = ? AND is_active = TRUE`,
      [sessionToken]
    );

    if (rows && rows.length > 0) {
      const session = rows[0];
      let permissions = MASTER_PERMISSIONS;
      if (session.permissions) {
        try {
          permissions = typeof session.permissions === "string" ? JSON.parse(session.permissions) : session.permissions;
        } catch (e) {}
      }

      return NextResponse.json({
        authenticated: true,
        role: session.role || "master",
        username: session.username || "Master Admin",
        permissions
      });
    }

    return NextResponse.json({ authenticated: false }, { status: 401 });
  } catch (error) {
    const sessionToken = req.cookies.get(COOKIE_NAME)?.value;
    if (sessionToken && sessionToken.startsWith("nova_master_")) {
      return NextResponse.json({
        authenticated: true,
        role: "master",
        username: "Master Admin (Offline Mode)",
        permissions: MASTER_PERMISSIONS
      });
    }
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}

// Login via Master Key ("noor") OR Manager credentials (username + password)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { key, username, password } = body;

    let userRole = "manager";
    let userNameDisplay = "Manager";
    let userPermissions = MASTER_PERMISSIONS;

    // Case A: Master Key "noor"
    if (key && key.trim() === MASTER_KEY) {
      userRole = "master";
      userNameDisplay = "Master Admin";
      userPermissions = MASTER_PERMISSIONS;
    } 
    // Case B: Manager Login (username + password)
    else if (username && password) {
      try {
        await initDatabase();
        const p = getPool();
        const pwdHash = crypto.createHash("sha256").update(password).digest("hex");

        const [rows]: any = await p.query(
          `SELECT * FROM nova_managers WHERE username = ? AND password_hash = ?`,
          [username.trim(), pwdHash]
        );

        if (!rows || rows.length === 0) {
          return NextResponse.json({ success: false, message: "Invalid manager username or password" }, { status: 401 });
        }

        const mgr = rows[0];
        userRole = mgr.role || "manager";
        userNameDisplay = mgr.name || mgr.username;
        try {
          userPermissions = typeof mgr.permissions === "string" ? JSON.parse(mgr.permissions) : mgr.permissions;
        } catch (e) {
          userPermissions = {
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
        }
      } catch (dbErr) {
        return NextResponse.json({ success: false, message: "Database verification failed" }, { status: 401 });
      }
    } else {
      return NextResponse.json({ success: false, message: "Missing login credentials" }, { status: 401 });
    }

    const sessionId = "nova_sess_" + crypto.randomBytes(24).toString("hex");
    const keyHash = crypto.createHash("sha256").update(key || password || "sess").digest("hex");

    try {
      await initDatabase();
      const p = getPool();

      if (userRole === "master") {
        // INVALIDATE ALL PREVIOUS SESSIONS FOR MASTER ADMIN -> Enforces ONLY ONE ACTIVE MASTER ADMIN
        await p.query(`UPDATE nova_admin_sessions SET is_active = FALSE WHERE role = 'master'`);
      }

      await p.query(
        `INSERT INTO nova_admin_sessions (session_id, username, role, permissions, master_key_hash, is_active) VALUES (?, ?, ?, ?, ?, TRUE)`,
        [sessionId, userNameDisplay, userRole, JSON.stringify(userPermissions), keyHash]
      );
    } catch (e) {
      console.warn("Session table insert notice:", (e as any)?.message);
    }

    const response = NextResponse.json({
      success: true,
      message: "Authentication successful",
      role: userRole,
      username: userNameDisplay,
      permissions: userPermissions
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: sessionId,
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24
    });

    return response;
  } catch (error) {
    return NextResponse.json({ success: false, message: "Authentication server error" }, { status: 500 });
  }
}

// Logout
export async function DELETE(req: NextRequest) {
  try {
    const sessionToken = req.cookies.get(COOKIE_NAME)?.value;
    if (sessionToken) {
      try {
        await initDatabase();
        const p = getPool();
        await p.query(`UPDATE nova_admin_sessions SET is_active = FALSE WHERE session_id = ?`, [sessionToken]);
      } catch (e) {}
    }
  } catch (e) {}

  const response = NextResponse.json({ success: true, message: "Logged out" });
  response.cookies.delete(COOKIE_NAME);
  return response;
}
