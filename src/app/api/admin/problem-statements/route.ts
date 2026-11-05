import { NextRequest, NextResponse } from "next/server";
import {
  getHackathonSettings,
  updateHackathonSettings,
  getAllProblemStatements,
  saveProblemStatement,
  deleteProblemStatement,
  getAllTeamSelections
} from "@/src/lib/problemStatements";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const settings = await getHackathonSettings();
    const statements = await getAllProblemStatements(true); // include drafts/hidden
    const selections = await getAllTeamSelections();

    // Compute metrics
    const totalStatements = statements.length;
    const revealedStatements = statements.filter((s) => s.isRevealed).length;
    const totalTeams = selections.length;

    const categoryBreakdown: Record<string, number> = {};
    for (const sel of selections) {
      categoryBreakdown[sel.psTitle] = (categoryBreakdown[sel.psTitle] || 0) + 1;
    }

    return NextResponse.json({
      success: true,
      settings,
      statements,
      selections,
      stats: {
        totalStatements,
        revealedStatements,
        totalTeams,
        categoryBreakdown
      }
    }, {
      headers: { "Cache-Control": "no-store, max-age=0" }
    });
  } catch (error) {
    console.error("GET /api/admin/problem-statements error:", error);
    return NextResponse.json({
      success: false,
      message: (error as any)?.message || "Failed to load admin problem statements data"
    }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title || !body.summary || !body.description) {
      return NextResponse.json({ success: false, message: "Title, Summary, and Description are required" }, { status: 400 });
    }

    const saved = await saveProblemStatement(body);
    return NextResponse.json({
      success: true,
      message: "Problem statement saved successfully",
      statement: saved
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: (error as any)?.message || "Failed to create problem statement"
    }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();

    // Check if updating master settings
    if (body.type === "settings" || body.settings) {
      const settingsPayload = body.settings || body;
      const updated = await updateHackathonSettings(settingsPayload);
      return NextResponse.json({
        success: true,
        message: "Hackathon reveal settings updated",
        settings: updated
      });
    }

    // Otherwise updating a statement
    if (!body.id) {
      return NextResponse.json({ success: false, message: "Missing statement ID" }, { status: 400 });
    }

    const saved = await saveProblemStatement(body);
    return NextResponse.json({
      success: true,
      message: "Problem statement updated successfully",
      statement: saved
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: (error as any)?.message || "Failed to update"
    }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, message: "Missing id parameter" }, { status: 400 });
    }

    await deleteProblemStatement(id);
    return NextResponse.json({
      success: true,
      message: "Problem statement deleted successfully"
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: (error as any)?.message || "Failed to delete problem statement"
    }, { status: 500 });
  }
}
