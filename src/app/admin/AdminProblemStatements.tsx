"use client";

import React, { useState, useMemo } from "react";
import {
  FileText,
  Lock,
  Unlock,
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  Copy,
  Check,
  ExternalLink,
  Download,
  Search,
  Users,
  Clock,
  X,
  QrCode
} from "lucide-react";

interface EvaluationCriterion {
  title: string;
  weight: string;
  description: string;
}

interface ProblemStatement {
  id: string;
  trackId: string;
  trackName: string;
  title: string;
  tagline: string;
  category: string;
  difficulty: "Intermediate" | "Advanced" | "Expert";
  summary: string;
  description: string;
  objectives: string[];
  deliverables: string[];
  constraints: string[];
  evaluationCriteria: EvaluationCriterion[];
  resources: any[];
  isRevealed: boolean;
  maxTeams: number;
  teamsCount?: number;
}

interface HackathonSettings {
  isRevealed: boolean;
  revealTimestamp: string;
  allowReselection: boolean;
  announcementTitle: string;
  announcementMessage: string;
  hackathonDate: string;
}

interface TeamSelection {
  id: string;
  teamName: string;
  leaderName: string;
  leaderContact?: string;
  membersCount?: number;
  psId: string;
  psTitle: string;
  selectedAt: string;
}

interface AdminProblemStatementsProps {
  canEdit: boolean;
  canDelete: boolean;
  statements: ProblemStatement[];
  settings: HackathonSettings;
  selections: TeamSelection[];
  stats: any;
  onRefresh: () => void;
}

export default function AdminProblemStatements({
  canEdit,
  canDelete,
  statements,
  settings,
  selections,
  stats,
  onRefresh
}: AdminProblemStatementsProps) {
  const [subTab, setSubTab] = useState<"statements" | "selections" | "settings">("statements");
  const [trackFilter, setTrackFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [teamSearchQuery, setTeamSearchQuery] = useState("");
  const [teamPsFilter, setTeamPsFilter] = useState("all");

  const [copiedLink, setCopiedLink] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingPs, setEditingPs] = useState<ProblemStatement | null>(null);
  const [formValues, setFormValues] = useState({
    id: "",
    trackId: "track-a",
    trackName: "Track A · AI Build Sprint",
    title: "",
    tagline: "",
    category: "Artificial Intelligence & Autonomous Systems",
    difficulty: "Advanced" as "Intermediate" | "Advanced" | "Expert",
    summary: "",
    description: "",
    objectivesStr: "",
    deliverablesStr: "",
    constraintsStr: "",
    isRevealed: true,
    maxTeams: 0
  });

  // Safe fallback for settings
  const fallbackSettings: HackathonSettings = {
    isRevealed: false,
    revealTimestamp: "2026-11-12T09:00:00.000Z",
    allowReselection: true,
    announcementTitle: "NOVA 2026 Problem Statement Allocation Protocol",
    announcementMessage: "Problem Statements are guarded under embargo until official reveal.",
    hackathonDate: "2026-11-12"
  };

  const currentSettings = settings || fallbackSettings;
  const safeStatements = statements || [];
  const safeSelections = selections || [];

  // Settings State for Tab 3
  const [settingsForm, setSettingsForm] = useState<HackathonSettings>(currentSettings);

  React.useEffect(() => {
    if (settings) {
      setSettingsForm(settings);
    }
  }, [settings]);

  // Handle Master Embargo Toggle
  const handleToggleMasterReveal = async () => {
    if (!canEdit) return alert("Permission denied: You do not have permission to modify reveal settings.");
    setActionLoading(true);
    try {
      const nextState = !currentSettings.isRevealed;
      const res = await fetch("/api/admin/problem-statements", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "settings",
          isRevealed: nextState
        })
      });
      const data = await res.json();
      if (data.success) {
        onRefresh();
      } else {
        alert(data.message || "Failed to update master reveal setting.");
      }
    } catch (e) {
      alert("Error toggling reveal status.");
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Individual PS Reveal/Hide Toggle
  const handleToggleIndividualReveal = async (ps: ProblemStatement) => {
    if (!canEdit) return alert("Permission denied: You do not have permission to edit problem statements.");
    setActionLoading(true);
    try {
      const updated = { ...ps, isRevealed: !ps.isRevealed };
      const res = await fetch("/api/admin/problem-statements", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated)
      });
      const data = await res.json();
      if (data.success) {
        onRefresh();
      } else {
        alert(data.message || "Failed to update problem statement.");
      }
    } catch (e) {
      alert("Error updating visibility.");
    } finally {
      setActionLoading(false);
    }
  };

  // Open Modal (Add or Edit)
  const openModal = (ps?: ProblemStatement) => {
    if (ps) {
      setEditingPs(ps);
      setFormValues({
        id: ps.id,
        trackId: ps.trackId || "track-a",
        trackName: ps.trackName || "Track A · AI Build Sprint",
        title: ps.title || "",
        tagline: ps.tagline || "",
        category: ps.category || "Artificial Intelligence & Autonomous Systems",
        difficulty: ps.difficulty || "Advanced",
        summary: ps.summary || "",
        description: ps.description || "",
        objectivesStr: (ps.objectives || []).join("\n"),
        deliverablesStr: (ps.deliverables || []).join("\n"),
        constraintsStr: (ps.constraints || []).join("\n"),
        isRevealed: ps.isRevealed !== undefined ? ps.isRevealed : true,
        maxTeams: ps.maxTeams || 0
      });
    } else {
      setEditingPs(null);
      setFormValues({
        id: "ps-nova-" + Date.now().toString().slice(-4),
        trackId: "track-a",
        trackName: "Track A · AI Build Sprint",
        title: "",
        tagline: "",
        category: "Artificial Intelligence & Autonomous Systems",
        difficulty: "Advanced",
        summary: "",
        description: "",
        objectivesStr: "1. Architect autonomous multi-agent pipeline\n2. Implement real-time verification\n3. Build live telemetry HUD",
        deliverablesStr: "1. Production-ready web service or orchestrator\n2. Working simulation terminal\n3. Architecture documentation",
        constraintsStr: "1. Median classification latency under 500ms\n2. Zero-trust boundary isolation\n3. Runs in containerized edge runtime",
        isRevealed: true,
        maxTeams: 0
      });
    }
    setShowModal(true);
  };

  // Save Problem Statement
  const handleSaveStatement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEdit) return alert("Permission denied: You do not have permission to edit problem statements.");

    const objectives = formValues.objectivesStr.split("\n").map((s) => s.trim()).filter(Boolean);
    const deliverables = formValues.deliverablesStr.split("\n").map((s) => s.trim()).filter(Boolean);
    const constraints = formValues.constraintsStr.split("\n").map((s) => s.trim()).filter(Boolean);

    let trackName = formValues.trackName;
    if (formValues.trackId === "track-a") trackName = "Track A · AI Build Sprint";
    else if (formValues.trackId === "track-b") trackName = "Track B · Multi-College Roadshow";
    else if (formValues.trackId === "track-c") trackName = "Track C · Global Online Challenge";
    else if (formValues.trackId === "track-d") trackName = "Track D · Dubai Grand Finale";

    const payload = {
      ...(editingPs ? {
        evaluationCriteria: editingPs.evaluationCriteria,
        resources: editingPs.resources
      } : {}),
      ...formValues,
      trackName,
      objectives,
      deliverables,
      constraints
    };

    setActionLoading(true);
    try {
      const method = editingPs ? "PUT" : "POST";
      const res = await fetch("/api/admin/problem-statements", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        setEditingPs(null);
        onRefresh();
      } else {
        alert(data.message || "Failed to save problem statement.");
      }
    } catch (err) {
      alert("Error saving problem statement.");
    } finally {
      setActionLoading(false);
    }
  };

  // Delete Problem Statement
  const handleDeleteStatement = async (id: string, title: string) => {
    if (!canDelete) return alert("Permission denied: You do not have permission to delete problem statements.");
    if (!confirm(`Are you sure you want to permanently delete:\n"${title}"?`)) return;

    setActionLoading(true);
    try {
      const res = await fetch(`/api/admin/problem-statements?id=${id}`, {
        method: "DELETE"
      });
      const data = await res.json();
      if (data.success) {
        onRefresh();
      } else {
        alert(data.message || "Failed to delete problem statement.");
      }
    } catch (e) {
      alert("Error deleting problem statement.");
    } finally {
      setActionLoading(false);
    }
  };

  // Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEdit) return alert("Permission denied: You do not have permission to modify settings.");

    setActionLoading(true);
    try {
      const res = await fetch("/api/admin/problem-statements", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "settings",
          ...settingsForm
        })
      });
      const data = await res.json();
      if (data.success) {
        alert("Protocol settings saved successfully!");
        onRefresh();
      } else {
        alert(data.message || "Failed to save settings.");
      }
    } catch (e) {
      alert("Error saving settings.");
    } finally {
      setActionLoading(false);
    }
  };

  const copyPortalUrl = () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://nova.spherehive.in";
    const url = `${origin}/problem-statement`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleExportCsv = () => {
    if (selections.length === 0) {
      alert("No team selections recorded yet to export.");
      return;
    }

    const headers = ["Team Name", "Leader Name", "Contact", "Selected Problem Statement", "Timestamp"];
    const rows = selections.map((s) => [
      `"${s.teamName.replace(/"/g, '""')}"`,
      `"${s.leaderName.replace(/"/g, '""')}"`,
      `"${(s.leaderContact || "").replace(/"/g, '""')}"`,
      `"${s.psTitle.replace(/"/g, '""')}"`,
      `"${new Date(s.selectedAt).toLocaleString()}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `nova_2026_team_allocations_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredStatements = useMemo(() => {
    return safeStatements.filter((s) => {
      const matchTrack = trackFilter === "all" || s.trackId === trackFilter;
      const matchQuery =
        !searchQuery.trim() ||
        s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.summary.toLowerCase().includes(searchQuery.toLowerCase());
      return matchTrack && matchQuery;
    });
  }, [safeStatements, trackFilter, searchQuery]);

  const filteredSelections = useMemo(() => {
    return safeSelections.filter((sel) => {
      const matchPs = teamPsFilter === "all" || sel.psId === teamPsFilter;
      const matchQuery =
        !teamSearchQuery.trim() ||
        sel.teamName.toLowerCase().includes(teamSearchQuery.toLowerCase()) ||
        sel.leaderName.toLowerCase().includes(teamSearchQuery.toLowerCase()) ||
        sel.psTitle.toLowerCase().includes(teamSearchQuery.toLowerCase());
      return matchPs && matchQuery;
    });
  }, [safeSelections, teamPsFilter, teamSearchQuery]);

  return (
    <div className="space-y-8 motion-safe:animate-in motion-reduce:animate-none">
      {/* ── 1. MASTER EMBARGO & QR CONTROLLER BANNER ─────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reveal Switch Card */}
        <div
          className={`lg:col-span-2 p-6 rounded-3xl border transition-colors flex flex-col justify-between gap-6 ${
            currentSettings.isRevealed
              ? "bg-gradient-to-br from-emerald-950/40 to-black border-emerald-500/30"
              : "bg-gradient-to-br from-amber-950/40 to-black border-amber-500/30"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    currentSettings.isRevealed ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                <span className="text-xs text-stone-400 font-geist">
                  hackathon embargo protocol
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium">
                {currentSettings.isRevealed
                  ? "Live revealed, portal open"
                  : "Embargo active, statements sealed"}
              </h2>
              <p className="font-geist text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
                {currentSettings.isRevealed
                  ? "Problem statements are actively visible to all participants scanning their badge QR code."
                  : "Participants currently see a countdown clock and guidelines. Unveil to grant immediate access."}
              </p>
            </div>

            <button
              type="button"
              disabled={actionLoading || !canEdit}
              onClick={handleToggleMasterReveal}
              className={`px-6 py-3.5 rounded-xl font-geist text-xs font-medium lowercase transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 self-start sm:self-center ${
                currentSettings.isRevealed
                  ? "bg-amber-500 hover:bg-amber-400 text-stone-950"
                  : "bg-emerald-400 hover:bg-emerald-300 text-stone-950"
              } disabled:opacity-50`}
            >
              {currentSettings.isRevealed ? (
                <>
                  <Lock className="w-4 h-4" /> engage embargo (hide)
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4" /> unveil now (instant live)
                </>
              )}
            </button>
          </div>

          {/* Quick Telemetry metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 font-geist text-xs">
            <div>
              <span className="text-stone-400 block text-[11px]">total statements</span>
              <span className="text-white font-medium text-lg font-mono">{safeStatements.length}</span>
            </div>
            <div>
              <span className="text-stone-400 block text-[11px]">active revealed</span>
              <span className="text-emerald-400 font-medium text-lg font-mono">
                {safeStatements.filter((s) => s.isRevealed).length}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block text-[11px]">teams allocated</span>
              <span className="text-amber-400 font-medium text-lg font-mono">{safeSelections.length}</span>
            </div>
            <div>
              <span className="text-stone-400 block text-[11px]">reselection</span>
              <span className="text-white font-medium text-sm mt-1 block">
                {currentSettings.allowReselection ? "allowed" : "locked"}
              </span>
            </div>
          </div>
        </div>

        {/* QR Code & Participant Badge Link Card */}
        <div className="p-6 rounded-3xl border border-white/10 bg-black/60 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-stone-400 mb-2 font-geist text-xs">
              <QrCode className="w-4 h-4 text-amber-400" />
              <span>participant badge qr link</span>
            </div>
            <h3 className="font-serif text-xl text-white font-medium">QR Destination URL</h3>
            <p className="font-geist text-xs text-stone-400 mt-1">
              Encode this exact URL into the participant ID badges. When scanned, it authenticates the team session automatically.
            </p>

            <div className="mt-4 p-3 rounded-xl bg-black border border-white/15 font-mono text-xs text-stone-200 select-all break-all">
              https://nova.spherehive.in/problem-statement
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={copyPortalUrl}
              className="flex-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-geist text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? "copied link" : "copy qr link"}</span>
            </button>

            <a
              href="/problem-statement"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl border border-white/15 hover:border-white/30 text-stone-300 hover:text-white font-geist text-xs flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              title="Test Participant Experience"
            >
              <span>test</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* ── 2. SUB-TAB SWITCHER ─────────────────────────────── */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab("statements")}
            className={`font-geist text-xs px-4 py-2.5 rounded-xl cursor-pointer transition-colors whitespace-nowrap ${
              subTab === "statements"
                ? "bg-white text-stone-950 font-medium"
                : "text-stone-400 hover:text-white"
            }`}
          >
            problem statements ({safeStatements.length})
          </button>

          <button
            type="button"
            onClick={() => setSubTab("selections")}
            className={`font-geist text-xs px-4 py-2.5 rounded-xl cursor-pointer transition-colors whitespace-nowrap ${
              subTab === "selections"
                ? "bg-amber-400 text-stone-950 font-medium"
                : "text-amber-400/80 hover:text-amber-300"
            }`}
          >
            allocated teams ({safeSelections.length})
          </button>

          <button
            type="button"
            onClick={() => setSubTab("settings")}
            className={`font-geist text-xs px-4 py-2.5 rounded-xl cursor-pointer transition-colors whitespace-nowrap ${
              subTab === "settings"
                ? "bg-white/20 text-white font-medium"
                : "text-stone-400 hover:text-white"
            }`}
          >
            protocol settings
          </button>
        </div>

        {subTab === "statements" && canEdit && (
          <button
            type="button"
            onClick={() => openModal()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-stone-950 hover:bg-amber-300 font-geist text-xs font-medium cursor-pointer transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>add statement</span>
          </button>
        )}

        {subTab === "selections" && (
          <button
            type="button"
            onClick={handleExportCsv}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-geist text-xs cursor-pointer transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>export csv</span>
          </button>
        )}
      </div>

      {/* ── 3. SUB-TAB CONTENT: STATEMENTS ───────────────────── */}
      {subTab === "statements" && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 overflow-x-auto py-1">
              {[
                { id: "all", label: "all tracks" },
                { id: "track-a", label: "track a (ai sprint)" },
                { id: "track-b", label: "track b (roadshow)" },
                { id: "track-c", label: "track c (global online)" },
                { id: "track-d", label: "track d (dubai finale)" }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTrackFilter(t.id)}
                  className={`font-geist text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    trackFilter === t.id
                      ? "bg-white text-stone-950 border-white font-medium"
                      : "border-white/10 text-stone-400 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search statements..."
                className="w-full sm:w-64 pl-9 pr-4 py-2 bg-black/60 border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-white/40 font-geist"
              />
            </div>
          </div>

          {/* Statements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredStatements.length === 0 ? (
              <div className="col-span-full p-12 rounded-3xl border border-white/10 bg-black/40 text-center font-geist text-sm text-stone-400">
                No problem statements found matching the filters.
              </div>
            ) : (
              filteredStatements.map((ps) => (
                <div
                  key={ps.id}
                  className="p-6 rounded-3xl border border-white/15 bg-black/50 flex flex-col justify-between gap-4 hover:border-white/30 transition-colors"
                >
                  <div>
                    {/* Header Badges */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-geist text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {ps.trackId}
                        </span>
                        <span className="font-geist text-xs px-2.5 py-1 rounded-full bg-white/10 text-stone-300">
                          {ps.difficulty}
                        </span>
                        <span
                          className={`font-geist text-xs px-2 py-0.5 rounded-full flex items-center gap-1 ${
                            ps.isRevealed
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                              : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                          }`}
                        >
                          {ps.isRevealed ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          <span>{ps.isRevealed ? "revealed" : "draft"}</span>
                        </span>
                      </div>

                      <span className="font-geist text-xs text-stone-400">
                        {ps.teamsCount || 0} teams selected
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl text-white font-medium mb-1.5 leading-snug">
                      {ps.title}
                    </h3>
                    {ps.tagline && (
                      <span className="font-geist text-xs text-amber-400/90 block mb-3">
                        {ps.tagline}
                      </span>
                    )}

                    <p className="font-geist text-xs text-stone-300 leading-relaxed line-clamp-3 mb-4">
                      {ps.summary}
                    </p>

                    <div className="p-3 rounded-xl bg-black/60 border border-white/10 text-xs font-geist text-stone-400 space-y-1">
                      <div>category: <span className="text-white">{ps.category}</span></div>
                      <div>objectives: <span className="text-white">{(ps.objectives || []).length} items</span></div>
                      <div>deliverables: <span className="text-white">{(ps.deliverables || []).length} items</span></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                    <button
                      type="button"
                      onClick={() => handleToggleIndividualReveal(ps)}
                      className={`font-geist text-xs px-3 py-1.5 rounded-lg border transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                        ps.isRevealed
                          ? "border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                          : "border-stone-500 text-stone-400 hover:text-white"
                      }`}
                    >
                      {ps.isRevealed ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>{ps.isRevealed ? "hide" : "reveal"}</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openModal(ps)}
                        className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
                        title="Edit Statement"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteStatement(ps.id, ps.title)}
                        className="p-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 cursor-pointer transition-colors"
                        title="Delete Statement"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ── 4. SUB-TAB CONTENT: TEAM ALLOCATIONS ──────────────── */}
      {subTab === "selections" && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
              <input
                type="text"
                value={teamSearchQuery}
                onChange={(e) => setTeamSearchQuery(e.target.value)}
                placeholder="Search team or leader name..."
                className="w-full pl-9 pr-4 py-2 bg-black/60 border border-white/15 rounded-xl text-xs text-white focus:outline-none focus:border-white/40 font-geist"
              />
            </div>

            <select
              value={teamPsFilter}
              onChange={(e) => setTeamPsFilter(e.target.value)}
              className="bg-black/60 border border-white/15 rounded-xl px-4 py-2 text-xs text-white focus:outline-none font-geist"
            >
              <option value="all">all statements</option>
              {safeStatements.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title.slice(0, 40)}...
                </option>
              ))}
            </select>
          </div>

          {/* Allocations Table */}
          <div className="rounded-3xl border border-white/10 bg-black/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-geist text-xs">
                <thead className="bg-white/5 font-geist text-xs text-stone-400 border-b border-white/10">
                  <tr>
                    <th className="px-6 py-4 font-normal">team name</th>
                    <th className="px-6 py-4 font-normal">leader name</th>
                    <th className="px-6 py-4 font-normal">contact</th>
                    <th className="px-6 py-4 font-normal">selected statement</th>
                    <th className="px-6 py-4 font-normal text-right">timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-stone-300">
                  {filteredSelections.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-stone-400">
                        No team allocations recorded yet.
                      </td>
                    </tr>
                  ) : (
                    filteredSelections.map((sel) => (
                      <tr key={sel.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-medium text-white">
                          <span className="flex items-center gap-2">
                            <Users className="w-3.5 h-3.5 text-amber-400" />
                            {sel.teamName}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-stone-200">{sel.leaderName}</td>
                        <td className="px-6 py-4 font-mono text-stone-400">
                          {sel.leaderContact || "—"}
                        </td>
                        <td className="px-6 py-4 text-white font-medium max-w-xs truncate">
                          {sel.psTitle}
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-[11px] text-stone-400 whitespace-nowrap">
                          {new Date(sel.selectedAt).toLocaleDateString()} ·{" "}
                          {new Date(sel.selectedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── 5. SUB-TAB CONTENT: SETTINGS ─────────────────────── */}
      {subTab === "settings" && (
        <form onSubmit={handleSaveSettings} className="max-w-2xl space-y-6">
          <div className="p-6 rounded-3xl border border-white/10 bg-black/50 space-y-5">
            <h3 className="font-serif text-xl text-white font-medium">Protocol reveal parameters</h3>

            <div>
              <label className="font-geist text-xs text-stone-400 block mb-1.5">
                target scheduled reveal date and time
              </label>
              <input
                type="text"
                value={settingsForm?.revealTimestamp || ""}
                onChange={(e) => setSettingsForm({ ...settingsForm, revealTimestamp: e.target.value })}
                placeholder="2026-11-12T09:00:00.000Z"
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-mono"
              />
              <span className="font-geist text-[11px] text-stone-400 block mt-1">
                Used to drive the countdown timer on participant mobile screens before release.
              </span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-black/60 border border-white/10">
              <div>
                <span className="font-geist text-xs text-white font-medium block">
                  allow team reselection
                </span>
                <span className="font-geist text-xs text-stone-400 block mt-0.5">
                  Permit teams to change their chosen problem statement before the lock deadline.
                </span>
              </div>
              <input
                type="checkbox"
                checked={Boolean(settingsForm?.allowReselection)}
                onChange={(e) => setSettingsForm({ ...settingsForm, allowReselection: e.target.checked })}
                className="w-5 h-5 accent-amber-400 rounded cursor-pointer"
              />
            </div>

            <div>
              <label className="font-geist text-xs text-stone-400 block mb-1.5">
                embargo announcement headline
              </label>
              <input
                type="text"
                value={settingsForm?.announcementTitle || ""}
                onChange={(e) => setSettingsForm({ ...settingsForm, announcementTitle: e.target.value })}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
              />
            </div>

            <div>
              <label className="font-geist text-xs text-stone-400 block mb-1.5">
                embargo explanation message
              </label>
              <textarea
                rows={3}
                value={settingsForm?.announcementMessage || ""}
                onChange={(e) => setSettingsForm({ ...settingsForm, announcementMessage: e.target.value })}
                className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={actionLoading}
                className="px-6 py-3 rounded-xl bg-amber-400 text-stone-950 font-geist text-xs font-medium hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                save protocol settings
              </button>
            </div>
          </div>
        </form>
      )}

      {/* ── 6. STATEMENT MODAL (ADD / EDIT) ──────────────────── */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 bg-black/80 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rounded-3xl border border-white/15 bg-black w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden my-auto pointer-events-auto cursor-default"
          >
            {/* Header */}
            <div className="px-6 py-4 sm:py-5 border-b border-white/10 flex items-center justify-between bg-black shrink-0">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                {editingPs ? "Edit problem statement" : "Add problem statement"}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSaveStatement}
              id="ps-form"
              className="p-6 space-y-4 font-geist overflow-y-auto flex-1 custom-scrollbar"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-geist text-xs text-stone-400 block mb-1.5">
                    identifier slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={formValues.id}
                    onChange={(e) => setFormValues({ ...formValues, id: e.target.value })}
                    disabled={Boolean(editingPs)}
                    placeholder="e.g. ps-ai-01"
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-white/40 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="font-geist text-xs text-stone-400 block mb-1.5">
                    track
                  </label>
                  <select
                    value={formValues.trackId}
                    onChange={(e) => setFormValues({ ...formValues, trackId: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                  >
                    <option value="track-a">Track A · AI Build Sprint</option>
                    <option value="track-b">Track B · Multi-College Roadshow</option>
                    <option value="track-c">Track C · Global Online Challenge</option>
                    <option value="track-d">Track D · Dubai Grand Finale</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-geist text-xs text-stone-400 block mb-1.5">
                  challenge title *
                </label>
                <input
                  type="text"
                  required
                  value={formValues.title}
                  onChange={(e) => setFormValues({ ...formValues, title: e.target.value })}
                  placeholder="e.g. Autonomous Multi-Agent Trade Compliance Mesh"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="font-geist text-xs text-stone-400 block mb-1.5">
                    category or domain
                  </label>
                  <input
                    type="text"
                    value={formValues.category}
                    onChange={(e) => setFormValues({ ...formValues, category: e.target.value })}
                    placeholder="e.g. Artificial Intelligence"
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                  />
                </div>

                <div>
                  <label className="font-geist text-xs text-stone-400 block mb-1.5">
                    difficulty level
                  </label>
                  <select
                    value={formValues.difficulty}
                    onChange={(e) => setFormValues({ ...formValues, difficulty: e.target.value as any })}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                  >
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>

                <div>
                  <label className="font-geist text-xs text-stone-400 block mb-1.5">
                    max teams (0: no limit)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formValues.maxTeams}
                    onChange={(e) => setFormValues({ ...formValues, maxTeams: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-geist text-xs text-stone-400 block mb-1.5">
                  tagline
                </label>
                <input
                  type="text"
                  value={formValues.tagline}
                  onChange={(e) => setFormValues({ ...formValues, tagline: e.target.value })}
                  placeholder="e.g. Multi-Agent, Sub-Second Latency, Verification"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist text-xs"
                />
              </div>

              <div>
                <label className="font-geist text-xs text-stone-400 block mb-1.5">
                  executive summary *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formValues.summary}
                  onChange={(e) => setFormValues({ ...formValues, summary: e.target.value })}
                  placeholder="Concise 2-sentence summary of the problem statement."
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div>
                <label className="font-geist text-xs text-stone-400 block mb-1.5">
                  full context and problem scope *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formValues.description}
                  onChange={(e) => setFormValues({ ...formValues, description: e.target.value })}
                  placeholder="Detailed breakdown of industry background, friction points, and problem scope."
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div>
                <label className="font-geist text-xs text-stone-400 block mb-1.5">
                  key objectives (one per line)
                </label>
                <textarea
                  rows={3}
                  value={formValues.objectivesStr}
                  onChange={(e) => setFormValues({ ...formValues, objectivesStr: e.target.value })}
                  placeholder="Objective 1&#10;Objective 2&#10;Objective 3"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div>
                <label className="font-geist text-xs text-stone-400 block mb-1.5">
                  mandatory deliverables (one per line)
                </label>
                <textarea
                  rows={3}
                  value={formValues.deliverablesStr}
                  onChange={(e) => setFormValues({ ...formValues, deliverablesStr: e.target.value })}
                  placeholder="Production web app&#10;Architecture design doc&#10;Live simulation demo"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div>
                <label className="font-geist text-xs text-stone-400 block mb-1.5">
                  technical constraints (one per line)
                </label>
                <textarea
                  rows={2}
                  value={formValues.constraintsStr}
                  onChange={(e) => setFormValues({ ...formValues, constraintsStr: e.target.value })}
                  placeholder="Sub-500ms latency&#10;Zero cloud external APIs"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-geist text-xs text-stone-300">
                  <input
                    type="checkbox"
                    checked={formValues.isRevealed}
                    onChange={(e) => setFormValues({ ...formValues, isRevealed: e.target.checked })}
                    className="w-4 h-4 accent-amber-400 rounded cursor-pointer"
                  />
                  <span>Reveal this statement (Visible to participants)</span>
                </label>
              </div>
            </form>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10 bg-black flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-5 py-2.5 rounded-xl border border-white/15 text-white/70 hover:text-white font-geist text-xs cursor-pointer transition-colors whitespace-nowrap"
              >
                cancel
              </button>
              <button
                type="submit"
                form="ps-form"
                disabled={actionLoading}
                className="px-6 py-2.5 rounded-xl bg-amber-400 text-stone-950 hover:bg-amber-300 font-geist text-xs font-medium cursor-pointer transition-colors whitespace-nowrap disabled:opacity-50"
              >
                {actionLoading ? "saving..." : "save problem statement"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
