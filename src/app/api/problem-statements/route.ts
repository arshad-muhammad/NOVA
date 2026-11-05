import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  getHackathonSettings,
  getAllProblemStatements,
  getProblemStatementById,
  getTeamSelectionByToken,
  getTeamSelectionByName,
  saveTeamSelection
} from "@/src/lib/problemStatements";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const SESSION_COOKIE = "nova_team_session";

export async function GET(req: NextRequest) {
  try {
    const settings = await getHackathonSettings();
    const sessionToken = req.cookies.get(SESSION_COOKIE)?.value || req.nextUrl.searchParams.get("session") || "";
    const teamNameQuery = req.nextUrl.searchParams.get("teamName") || "";
    const leaderNameQuery = req.nextUrl.searchParams.get("leaderName") || "";

    let currentTeamSelection = null;
    if (sessionToken) {
      currentTeamSelection = await getTeamSelectionByToken(sessionToken);
    }
    if (!currentTeamSelection && teamNameQuery) {
      currentTeamSelection = await getTeamSelectionByName(teamNameQuery, leaderNameQuery);
    }

    // If hackathon statements are hidden (embargo active), and no team selection already exists:
    // we still provide settings so participant page can display countdown and info.
    const statements = await getAllProblemStatements(false);

    let activeSelectedStatement = null;
    if (currentTeamSelection) {
      activeSelectedStatement = await getProblemStatementById(currentTeamSelection.psId);
    }

    return NextResponse.json({
      success: true,
      settings,
      isRevealed: settings.isRevealed,
      statements: settings.isRevealed ? statements : [],
      teamSelection: currentTeamSelection,
      selectedStatement: activeSelectedStatement
    }, {
      headers: { "Cache-Control": "no-store, max-age=0" }
    });
  } catch (error) {
    console.error("GET /api/problem-statements error:", error);
    return NextResponse.json({
      success: false,
      message: "Failed to retrieve problem statements"
    }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { teamName, leaderName, leaderContact, psId, membersCount } = body;

    if (!teamName || !teamName.trim()) {
      return NextResponse.json({ success: false, message: "Team Name is required." }, { status: 400 });
    }
    if (!leaderName || !leaderName.trim()) {
      return NextResponse.json({ success: false, message: "Team Leader Name is required." }, { status: 400 });
    }
    if (!psId || !psId.trim()) {
      return NextResponse.json({ success: false, message: "Please select a problem statement." }, { status: 400 });
    }

    const settings = await getHackathonSettings();
    if (!settings.isRevealed) {
      return NextResponse.json({
        success: false,
        message: "Problem Statements are currently under embargo. Selection is not yet unlocked."
      }, { status: 403 });
    }

    const targetPs = await getProblemStatementById(psId);
    if (!targetPs) {
      return NextResponse.json({ success: false, message: "Selected Problem Statement does not exist." }, { status: 404 });
    }

    // Check if team has already selected and re-selection is disabled
    let existingToken = req.cookies.get(SESSION_COOKIE)?.value || body.sessionToken;
    let existingSelection = null;
    if (existingToken) {
      existingSelection = await getTeamSelectionByToken(existingToken);
    }
    if (!existingSelection) {
      existingSelection = await getTeamSelectionByName(teamName, leaderName);
    }

    if (existingSelection && !settings.allowReselection && existingSelection.psId !== psId) {
      return NextResponse.json({
        success: false,
        message: "Problem Statement selection is locked by organizers. Modification is not permitted."
      }, { status: 403 });
    }

    const sessionToken = existingToken || ("nova_team_" + crypto.randomBytes(16).toString("hex"));

    const selection = await saveTeamSelection({
      teamName: teamName.trim(),
      leaderName: leaderName.trim(),
      leaderContact: leaderContact ? leaderContact.trim() : "",
      membersCount: Number(membersCount) || 4,
      psId,
      sessionToken
    });

    const response = NextResponse.json({
      success: true,
      message: "Problem Statement successfully locked in!",
      selection,
      statement: targetPs
    });

    // Set cookie valid for 14 days
    response.cookies.set(SESSION_COOKIE, sessionToken, {
      httpOnly: false, // Accessible to client so localStorage sync works
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 14,
      path: "/"
    });

    return response;
  } catch (error) {
    console.error("POST /api/problem-statements error:", error);
    return NextResponse.json({
      success: false,
      message: (error as any)?.message || "Internal server error while saving selection."
    }, { status: 500 });
  }
}
