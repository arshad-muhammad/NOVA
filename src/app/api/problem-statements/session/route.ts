import { NextRequest, NextResponse } from "next/server";
import {
  getTeamSelectionByToken,
  getTeamSelectionByName,
  getProblemStatementById
} from "@/src/lib/problemStatements";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SESSION_COOKIE = "nova_team_session";

export async function GET(req: NextRequest) {
  try {
    const sessionToken = req.cookies.get(SESSION_COOKIE)?.value || req.nextUrl.searchParams.get("session") || "";
    const teamName = req.nextUrl.searchParams.get("teamName") || "";
    const leaderName = req.nextUrl.searchParams.get("leaderName") || "";

    let selection = null;
    if (sessionToken) {
      selection = await getTeamSelectionByToken(sessionToken);
    }
    if (!selection && teamName) {
      selection = await getTeamSelectionByName(teamName, leaderName);
    }

    if (!selection) {
      return NextResponse.json({ authenticated: false });
    }

    const statement = await getProblemStatementById(selection.psId);

    const response = NextResponse.json({
      authenticated: true,
      selection,
      statement
    });

    // Refresh cookie
    response.cookies.set(SESSION_COOKIE, selection.sessionToken, {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 14,
      path: "/"
    });

    return response;
  } catch (error) {
    return NextResponse.json({ authenticated: false, error: (error as any)?.message });
  }
}

// Log out / clear team session
export async function POST(req: NextRequest) {
  const response = NextResponse.json({ success: true, message: "Logged out from team session" });
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: false,
    maxAge: 0,
    path: "/"
  });
  return response;
}
