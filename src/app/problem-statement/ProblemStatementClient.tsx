"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Unlock,
  Clock,
  Search,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Printer,
  Users,
  ArrowRight
} from "lucide-react";
import "./problem-statement.css";

interface EvaluationCriterion {
  title: string;
  weight: string;
  description: string;
}

interface ResourceLink {
  title: string;
  url: string;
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
  resources: ResourceLink[];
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
  sessionToken: string;
}

export default function ProblemStatementClient() {
  // Authentication & Session
  const [teamName, setTeamName] = useState("");
  const [leaderName, setLeaderName] = useState("");
  const [leaderContact, setLeaderContact] = useState("");
  const [membersCount, setMembersCount] = useState(4);
  const [sessionToken, setSessionToken] = useState<string>("");
  const [isIdentified, setIsIdentified] = useState(false);

  // Data & Settings
  const [settings, setSettings] = useState<HackathonSettings>({
    isRevealed: false,
    revealTimestamp: "2026-11-12T09:00:00.000Z",
    allowReselection: true,
    announcementTitle: "NOVA 2026 problem statement allocation protocol",
    announcementMessage: "Problem statements are guarded under embargo until official reveal.",
    hackathonDate: "November 12-13, 2026"
  });
  const [statements, setStatements] = useState<ProblemStatement[]>([]);
  const [currentSelection, setCurrentSelection] = useState<TeamSelection | null>(null);
  const [selectedStatement, setSelectedStatement] = useState<ProblemStatement | null>(null);

  // UI States
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successToast, setSuccessToast] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrackFilter, setSelectedTrackFilter] = useState("all");
  const [expandedStatementId, setExpandedStatementId] = useState<string | null>(null);
  const [pendingSelection, setPendingSelection] = useState<ProblemStatement | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Live Countdown state
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // 1. Initial Load & Session Recovery
  useEffect(() => {
    const cachedToken = localStorage.getItem("nova_team_token") || "";
    const cachedTeam = localStorage.getItem("nova_team_name") || "";
    const cachedLeader = localStorage.getItem("nova_leader_name") || "";
    const cachedContact = localStorage.getItem("nova_leader_contact") || "";

    if (cachedToken) setSessionToken(cachedToken);
    if (cachedTeam) setTeamName(cachedTeam);
    if (cachedLeader) setLeaderName(cachedLeader);
    if (cachedContact) setLeaderContact(cachedContact);

    if (cachedTeam && cachedLeader) {
      setIsIdentified(true);
    }

    fetchPortalData(cachedToken, cachedTeam, cachedLeader);
  }, []);

  // 2. Periodic Live Sync (Every 6 seconds) to detect instant admin reveal
  useEffect(() => {
    const interval = setInterval(() => {
      fetchPortalData(sessionToken, teamName, leaderName, true);
    }, 6000);
    return () => clearInterval(interval);
  }, [sessionToken, teamName, leaderName]);

  // 3. Countdown timer calculations
  useEffect(() => {
    if (settings.isRevealed) return;

    const timer = setInterval(() => {
      const targetTime = new Date(settings.revealTimestamp).getTime();
      const now = Date.now();
      const diff = Math.max(0, targetTime - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setCountdown({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [settings.revealTimestamp, settings.isRevealed]);

  const fetchPortalData = async (token?: string, team?: string, leader?: string, isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      const params = new URLSearchParams();
      if (token) params.set("session", token);
      if (team) params.set("teamName", team);
      if (leader) params.set("leaderName", leader);

      const res = await fetch(`/api/problem-statements?${params.toString()}`);
      const data = await res.json();

      if (data.success) {
        if (data.settings) setSettings(data.settings);
        if (data.statements) setStatements(data.statements);
        if (data.teamSelection) {
          setCurrentSelection(data.teamSelection);
          setIsIdentified(true);
          setTeamName(data.teamSelection.teamName);
          setLeaderName(data.teamSelection.leaderName);
          if (data.teamSelection.leaderContact) setLeaderContact(data.teamSelection.leaderContact);
          if (data.teamSelection.sessionToken) {
            setSessionToken(data.teamSelection.sessionToken);
            localStorage.setItem("nova_team_token", data.teamSelection.sessionToken);
          }
        }
        if (data.selectedStatement) {
          setSelectedStatement(data.selectedStatement);
        }
      }
    } catch (err) {
      console.error("Portal data fetch error:", err);
    } finally {
      if (!isSilent) setLoading(false);
    }
  };

  // Handle Team Login / Registration
  const handleIdentifyTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName.trim() || !leaderName.trim()) {
      setErrorMessage("Please enter both your team name and leader name.");
      return;
    }

    setErrorMessage("");
    localStorage.setItem("nova_team_name", teamName.trim());
    localStorage.setItem("nova_leader_name", leaderName.trim());
    if (leaderContact.trim()) {
      localStorage.setItem("nova_leader_contact", leaderContact.trim());
    }
    setIsIdentified(true);

    fetchPortalData(sessionToken, teamName.trim(), leaderName.trim());
    triggerToast(`Team ${teamName.trim()} authenticated successfully`);
  };

  // Handle Team Logout / Switch
  const handleLogout = async () => {
    try {
      await fetch("/api/problem-statements/session", { method: "POST" });
    } catch (e) {}

    localStorage.removeItem("nova_team_token");
    localStorage.removeItem("nova_team_name");
    localStorage.removeItem("nova_leader_name");
    localStorage.removeItem("nova_leader_contact");

    setSessionToken("");
    setTeamName("");
    setLeaderName("");
    setLeaderContact("");
    setIsIdentified(false);
    setCurrentSelection(null);
    setSelectedStatement(null);
    triggerToast("Logged out of team session");
  };

  // Submit PS Selection
  const handleConfirmSelection = async () => {
    if (!pendingSelection) return;
    setSubmitting(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/problem-statements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          teamName: teamName.trim(),
          leaderName: leaderName.trim(),
          leaderContact: leaderContact.trim(),
          membersCount,
          psId: pendingSelection.id,
          sessionToken
        })
      });

      const data = await res.json();
      if (data.success) {
        setCurrentSelection(data.selection);
        setSelectedStatement(data.statement);
        if (data.selection?.sessionToken) {
          setSessionToken(data.selection.sessionToken);
          localStorage.setItem("nova_team_token", data.selection.sessionToken);
        }
        setPendingSelection(null);
        triggerToast("Problem statement allocated to your team");
      } else {
        setErrorMessage(data.message || "Failed to confirm selection.");
      }
    } catch (err) {
      setErrorMessage("Network error while recording your selection.");
    } finally {
      setSubmitting(false);
    }
  };

  const triggerToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(""), 4500);
  };

  const copyMarkdownBrief = (ps: ProblemStatement) => {
    const brief = `# ${ps.title}\n\nTrack: ${ps.trackName} | Category: ${ps.category} | Difficulty: ${ps.difficulty}\n\n## Summary\n${ps.summary}\n\n## Background & Description\n${ps.description}\n\n## Key Objectives\n${ps.objectives.map((o) => `- ${o}`).join("\n")}\n\n## Deliverables\n${ps.deliverables.map((d) => `- ${d}`).join("\n")}\n\n## Constraints\n${ps.constraints.map((c) => `- ${c}`).join("\n")}\n\n## Evaluation Rubric\n${ps.evaluationCriteria.map((e) => `- ${e.title} (${e.weight}): ${e.description}`).join("\n")}\n`;

    navigator.clipboard.writeText(brief);
    setCopiedId(true);
    triggerToast("Problem statement brief copied to clipboard");
    setTimeout(() => setCopiedId(false), 2500);
  };

  // Filtered statements
  const filteredStatements = useMemo(() => {
    return statements.filter((ps) => {
      const matchTrack = selectedTrackFilter === "all" || ps.trackId === selectedTrackFilter;
      const matchQuery =
        !searchQuery.trim() ||
        ps.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ps.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ps.summary.toLowerCase().includes(searchQuery.toLowerCase());
      return matchTrack && matchQuery;
    });
  }, [statements, selectedTrackFilter, searchQuery]);

  return (
    <div className="ps-root ps-blueprint-grid min-h-screen text-[var(--color-ink)] flex flex-col pt-24 pb-20 px-4 md:px-8 lg:px-12">
      {/* Toast Notification */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 ps-well-elevated border border-[var(--color-live)] text-[var(--color-ink)] px-5 py-3 rounded-card flex items-center gap-3 text-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-[var(--color-live)] shrink-0" />
            <span className="font-geist">{successToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col">
        {/* Navigation Bar / Top Telemetry Banner */}
        <header className="ps-well px-5 py-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="ps-pulse-live" />
            <div>
              <span className="text-xs text-[var(--color-muted)] font-geist">
                nova 2026 hackathon allocation protocol
              </span>
              <h1 className="ps-headline text-lg text-[var(--color-ink)] lowercase">
                problem statement <span className="ps-verb">reveal</span> portal
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {isIdentified && (
              <div className="flex items-center gap-2 ps-tag text-xs font-geist">
                <Users className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                <span className="text-[var(--color-ink)] font-medium">{teamName}</span>
                <span className="text-[var(--color-muted)]">({leaderName})</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="ml-2 text-[var(--color-accent-2)] hover:underline cursor-pointer"
                  title="Switch or log out team"
                >
                  switch
                </button>
              </div>
            )}

            <div className="ps-tag text-xs font-geist">
              {settings.isRevealed ? (
                <span className="flex items-center gap-1.5 text-[var(--color-live)]">
                  <Unlock className="w-3.5 h-3.5" /> portal live
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-[var(--color-accent)]">
                  <Lock className="w-3.5 h-3.5" /> embargo active
                </span>
              )}
            </div>
          </div>
        </header>

        {/* ── STAGE 1: TEAM AUTHENTICATION / CHECK-IN GATE ────────── */}
        {!isIdentified && (
          <div className="flex-1 flex items-center justify-center py-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="ps-well-elevated w-full max-w-lg p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[var(--color-paper-2)] border border-[var(--color-rule-2)] flex items-center justify-center text-[var(--color-accent)]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[var(--color-muted)] font-geist">
                    participant qr access
                  </span>
                  <h2 className="ps-headline text-2xl text-[var(--color-ink)] lowercase">
                    authenticate your <span className="ps-verb">team</span>
                  </h2>
                </div>
              </div>

              <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-6 font-geist">
                You have reached the official problem statement selection terminal for NOVA 2026. Enter your team and leader name to unlock the statements and lock in your challenge.
              </p>

              {errorMessage && (
                <div className="mb-4 p-3 rounded-card bg-[var(--color-paper)] border border-[var(--color-error)] text-[var(--color-error)] text-xs font-mono">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleIdentifyTeam} className="space-y-4 font-geist">
                <div>
                  <label className="text-xs text-[var(--color-muted)] lowercase block mb-1.5">
                    team name *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. Neural Nexus"
                    className="ps-input w-full px-4 py-3 text-sm font-geist"
                  />
                </div>

                <div>
                  <label className="text-xs text-[var(--color-muted)] lowercase block mb-1.5">
                    team leader full name *
                  </label>
                  <input
                    type="text"
                    required
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    placeholder="e.g. Alex Chen"
                    className="ps-input w-full px-4 py-3 text-sm font-geist"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-[var(--color-muted)] lowercase block mb-1.5">
                      leader contact or phone
                    </label>
                    <input
                      type="text"
                      value={leaderContact}
                      onChange={(e) => setLeaderContact(e.target.value)}
                      placeholder="+971 or +91..."
                      className="ps-input w-full px-4 py-3 text-sm font-geist"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-[var(--color-muted)] lowercase block mb-1.5">
                      team members count
                    </label>
                    <select
                      value={membersCount}
                      onChange={(e) => setMembersCount(Number(e.target.value))}
                      className="ps-input w-full px-4 py-3 text-sm font-geist"
                    >
                      <option value={2}>2 members</option>
                      <option value={3}>3 members</option>
                      <option value={4}>4 members</option>
                      <option value={5}>5 members</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="ps-btn-primary w-full py-3.5 text-sm font-geist lowercase whitespace-nowrap"
                  >
                    enter portal and access statements <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>

                <p className="text-xs text-[var(--color-muted)] text-center pt-2 font-geist">
                  persisted session, scan qr at any time to resume
                </p>
              </form>
            </motion.div>
          </div>
        )}

        {/* ── STAGE 2: EMBARGO COUNTDOWN HUD (Identified, but Hidden) ── */}
        {isIdentified && !settings.isRevealed && !currentSelection && (
          <div className="flex-1 flex flex-col items-center justify-center py-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="ps-well-elevated w-full max-w-3xl p-6 sm:p-10 text-center"
            >
              <div className="inline-flex items-center gap-2 ps-tag ps-tag-accent mb-6 text-xs font-geist">
                <Clock className="w-3.5 h-3.5" />
                <span>embargo active, official reveal pending</span>
              </div>

              <h2 className="ps-headline text-3xl sm:text-4xl text-[var(--color-ink)] lowercase mb-4">
                problem statements <span className="ps-verb">unveiling</span> shortly
              </h2>

              <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-xl mx-auto mb-8 font-geist leading-relaxed">
                {settings.announcementMessage || "The hackathon problem statements are currently sealed under embargo. The terminal will automatically unlock the moment conveners trigger the live reveal."}
              </p>

              {/* Countdown Readout */}
              <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-md mx-auto mb-10">
                <div className="ps-well p-3 sm:p-4 text-center">
                  <div className="font-mono text-2xl sm:text-4xl font-bold text-[var(--color-ink)] tabular-nums">
                    {String(countdown.days).padStart(2, "0")}
                  </div>
                  <span className="text-[10px] sm:text-xs text-[var(--color-muted)] lowercase block mt-1 font-geist">days</span>
                </div>
                <div className="ps-well p-3 sm:p-4 text-center">
                  <div className="font-mono text-2xl sm:text-4xl font-bold text-[var(--color-ink)] tabular-nums">
                    {String(countdown.hours).padStart(2, "0")}
                  </div>
                  <span className="text-[10px] sm:text-xs text-[var(--color-muted)] lowercase block mt-1 font-geist">hours</span>
                </div>
                <div className="ps-well p-3 sm:p-4 text-center">
                  <div className="font-mono text-2xl sm:text-4xl font-bold text-[var(--color-ink)] tabular-nums">
                    {String(countdown.minutes).padStart(2, "0")}
                  </div>
                  <span className="text-[10px] sm:text-xs text-[var(--color-muted)] lowercase block mt-1 font-geist">minutes</span>
                </div>
                <div className="ps-well p-3 sm:p-4 text-center">
                  <div className="font-mono text-2xl sm:text-4xl font-bold text-[var(--color-accent)] tabular-nums">
                    {String(countdown.seconds).padStart(2, "0")}
                  </div>
                  <span className="text-[10px] sm:text-xs text-[var(--color-muted)] lowercase block mt-1 font-geist">seconds</span>
                </div>
              </div>

              <div className="p-4 rounded-card ps-well flex items-center justify-between gap-4 max-w-lg mx-auto text-left text-xs font-geist">
                <div className="flex items-center gap-2.5">
                  <span className="ps-pulse-live" />
                  <span className="text-[var(--color-muted)]">Live sync polling every 6s</span>
                </div>
                <span className="text-[var(--color-accent)]">{teamName} verified</span>
              </div>
            </motion.div>
          </div>
        )}

        {/* ── STAGE 3: ALLOCATED & LOCKED CARD (Team already made selection) ── */}
        {isIdentified && currentSelection && (
          <div className="space-y-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="ps-well-elevated p-6 sm:p-8 border border-[var(--color-accent)] relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--color-rule)] mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 ps-tag ps-tag-live text-xs font-geist mb-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>challenge allocation confirmed</span>
                  </div>
                  <span className="text-xs text-[var(--color-muted)] block font-geist">
                    Team {currentSelection.teamName}, leader: {currentSelection.leaderName}
                  </span>
                  <h2 className="ps-headline text-2xl sm:text-3xl text-[var(--color-ink)] lowercase mt-1">
                    {currentSelection.psTitle}
                  </h2>
                </div>

                <div className="flex items-center gap-3 shrink-0 flex-wrap">
                  {selectedStatement && (
                    <button
                      type="button"
                      onClick={() => copyMarkdownBrief(selectedStatement)}
                      className="ps-btn-secondary px-4 py-2.5 text-xs font-geist lowercase whitespace-nowrap"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedId ? "copied" : "copy brief"}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="ps-btn-secondary px-4 py-2.5 text-xs font-geist lowercase whitespace-nowrap"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>print brief</span>
                  </button>

                  {settings.allowReselection && (
                    <button
                      type="button"
                      onClick={() => setCurrentSelection(null)}
                      className="ps-btn-secondary px-4 py-2.5 text-xs font-geist lowercase text-[var(--color-accent)] border-[var(--color-accent)] whitespace-nowrap"
                    >
                      <span>change statement</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Full Problem Statement Details */}
              {selectedStatement ? (
                <div className="space-y-6 font-geist">
                  <div>
                    <h3 className="text-xs text-[var(--color-muted)] lowercase mb-2 font-geist">
                      executive summary
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--color-ink)] leading-relaxed">
                      {selectedStatement.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs text-[var(--color-muted)] lowercase mb-2 font-geist">
                      problem context and scope
                    </h3>
                    <p className="text-sm text-[var(--color-ink-2)] leading-relaxed whitespace-pre-line">
                      {selectedStatement.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--color-rule)]">
                    <div>
                      <h3 className="text-xs text-[var(--color-accent)] lowercase mb-2 font-geist">
                        key objectives
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[var(--color-ink)] list-disc pl-4">
                        {selectedStatement.objectives.map((obj, i) => (
                          <li key={i}>{obj}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs text-[var(--color-accent-2)] lowercase mb-2 font-geist">
                        mandatory deliverables
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[var(--color-ink)] list-disc pl-4">
                        {selectedStatement.deliverables.map((del, i) => (
                          <li key={i}>{del}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {selectedStatement.constraints.length > 0 && (
                    <div className="pt-4 border-t border-[var(--color-rule)]">
                      <h3 className="text-xs text-[var(--color-muted)] lowercase mb-2 font-geist">
                        technical constraints and stack limits
                      </h3>
                      <ul className="space-y-1 text-xs text-[var(--color-muted)] list-disc pl-4">
                        {selectedStatement.constraints.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedStatement.evaluationCriteria.length > 0 && (
                    <div className="pt-4 border-t border-[var(--color-rule)]">
                      <h3 className="text-xs text-[var(--color-muted)] lowercase mb-3 font-geist">
                        evaluation rubric and weights
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                        {selectedStatement.evaluationCriteria.map((ec, idx) => (
                          <div key={idx} className="ps-well p-3">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs text-[var(--color-ink)] font-medium font-geist">{ec.title}</span>
                              <span className="font-mono text-xs text-[var(--color-accent)]">{ec.weight}</span>
                            </div>
                            <p className="text-[11px] text-[var(--color-muted)] leading-tight font-geist">{ec.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-[var(--color-muted)] font-geist">
                  Allocated to {currentSelection.psTitle}. Loading statement brief...
                </p>
              )}
            </motion.div>
          </div>
        )}

        {/* ── STAGE 4: STATEMENTS GALLERY & SELECTION (Revealed & Looking to select) ── */}
        {isIdentified && settings.isRevealed && !currentSelection && (
          <div className="space-y-6">
            {/* Header & Filter Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[var(--color-rule)]">
              <div>
                <span className="text-xs text-[var(--color-muted)] font-geist">
                  official hackathon day reveal
                </span>
                <h2 className="ps-headline text-3xl text-[var(--color-ink)] lowercase">
                  select your team’s <span className="ps-verb">challenge</span>
                </h2>
              </div>

              {/* Search & Track Filters */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search problem statements..."
                    className="ps-input pl-9 pr-4 py-2 text-xs font-geist w-full sm:w-60"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                  {["all", "track-a", "track-b", "track-c"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTrackFilter(t)}
                      className={`ps-tag text-xs font-geist cursor-pointer ${
                        selectedTrackFilter === t ? "ps-tag-accent font-medium" : ""
                      }`}
                    >
                      {t === "all" ? "all tracks" : t.replace("-", " ")}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Error banner if submission fails */}
            {errorMessage && (
              <div className="p-3 rounded-card bg-[var(--color-paper-2)] border border-[var(--color-error)] text-[var(--color-error)] text-xs font-mono">
                {errorMessage}
              </div>
            )}

            {/* Statements List / Grid */}
            <div className="grid grid-cols-1 gap-6">
              {filteredStatements.length === 0 ? (
                <div className="ps-well p-12 text-center">
                  <p className="text-sm text-[var(--color-muted)] font-geist">
                    No problem statements found matching your filter criteria.
                  </p>
                </div>
              ) : (
                filteredStatements.map((ps) => {
                  const isExpanded = expandedStatementId === ps.id;

                  return (
                    <div
                      key={ps.id}
                      className="ps-well p-6 sm:p-7 flex flex-col justify-between transition-colors"
                    >
                      <div>
                        {/* Meta Tags */}
                        <div className="flex items-center justify-between gap-3 flex-wrap mb-3">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="ps-tag ps-tag-accent text-xs font-geist">{ps.trackName}</span>
                            <span className="ps-tag text-xs font-geist">{ps.category}</span>
                            <span className="ps-tag text-xs font-geist">{ps.difficulty}</span>
                          </div>

                          {ps.teamsCount !== undefined && ps.teamsCount > 0 && (
                            <span className="text-xs text-[var(--color-muted)] font-geist">
                              {ps.teamsCount} {ps.teamsCount === 1 ? "team" : "teams"} selected
                            </span>
                          )}
                        </div>

                        {/* Title & Tagline */}
                        <h3 className="ps-headline text-xl sm:text-2xl text-[var(--color-ink)] lowercase mb-2">
                          {ps.title}
                        </h3>
                        {ps.tagline && (
                          <span className="text-xs text-[var(--color-accent)] block mb-3 font-geist">
                            {ps.tagline}
                          </span>
                        )}

                        {/* Summary */}
                        <p className="text-sm text-[var(--color-ink-2)] font-geist leading-relaxed mb-4">
                          {ps.summary}
                        </p>

                        {/* Accordion Details */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden pt-4 border-t border-[var(--color-rule)] space-y-5 text-sm font-geist"
                            >
                              <div>
                                <h4 className="text-xs text-[var(--color-muted)] lowercase mb-1.5 font-geist">
                                  challenge context
                                </h4>
                                <p className="text-xs text-[var(--color-ink-2)] leading-relaxed whitespace-pre-line font-geist">
                                  {ps.description}
                                </p>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <h4 className="text-xs text-[var(--color-accent)] lowercase mb-1.5 font-geist">
                                    core objectives
                                  </h4>
                                  <ul className="space-y-1 text-xs text-[var(--color-ink)] list-disc pl-4 font-geist">
                                    {ps.objectives.map((obj, i) => (
                                      <li key={i}>{obj}</li>
                                    ))}
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="text-xs text-[var(--color-accent-2)] lowercase mb-1.5 font-geist">
                                    expected deliverables
                                  </h4>
                                  <ul className="space-y-1 text-xs text-[var(--color-ink)] list-disc pl-4 font-geist">
                                    {ps.deliverables.map((del, i) => (
                                      <li key={i}>{del}</li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {ps.evaluationCriteria.length > 0 && (
                                <div>
                                  <h4 className="text-xs text-[var(--color-muted)] lowercase mb-2 font-geist">
                                    evaluation criteria
                                  </h4>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                    {ps.evaluationCriteria.map((ec, idx) => (
                                      <div key={idx} className="ps-well p-2.5">
                                        <div className="flex justify-between font-medium font-geist">
                                          <span>{ec.title}</span>
                                          <span className="font-mono text-[var(--color-accent)]">{ec.weight}</span>
                                        </div>
                                        <span className="text-[11px] text-[var(--color-muted)] block mt-0.5 font-geist">
                                          {ec.description}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Footer Actions */}
                      <div className="flex items-center justify-between pt-5 mt-4 border-t border-[var(--color-rule)]">
                        <button
                          type="button"
                          onClick={() => setExpandedStatementId(isExpanded ? null : ps.id)}
                          className="text-xs text-[var(--color-muted)] hover:text-[var(--color-ink)] flex items-center gap-1 cursor-pointer font-geist whitespace-nowrap"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="w-3.5 h-3.5" /> collapse details
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-3.5 h-3.5" /> view full specifications
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setPendingSelection(ps)}
                          className="ps-btn-primary px-5 py-2.5 text-xs font-geist lowercase whitespace-nowrap"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>select this problem statement</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ── CONFIRMATION MODAL ── */}
        {pendingSelection && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="ps-well-elevated w-full max-w-lg p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[var(--color-paper-2)] border border-[var(--color-accent)] flex items-center justify-center text-[var(--color-accent)]">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[var(--color-muted)] font-geist">
                    confirm challenge allocation
                  </span>
                  <h3 className="ps-headline text-xl text-[var(--color-ink)] lowercase">
                    lock in statement for {teamName}
                  </h3>
                </div>
              </div>

              <div className="ps-well p-4 mb-6">
                <span className="ps-tag ps-tag-accent text-xs font-geist mb-2">
                  {pendingSelection.trackName}
                </span>
                <h4 className="ps-headline text-lg text-[var(--color-ink)] lowercase mb-1">
                  {pendingSelection.title}
                </h4>
                <p className="text-xs text-[var(--color-muted)] font-geist">
                  {pendingSelection.summary}
                </p>
              </div>

              <div className="p-3 ps-well mb-6 text-xs text-[var(--color-muted)] font-geist">
                Notice: Once locked, this statement will be registered to your team badge. Your mentors and evaluators will grade your project against these deliverables.
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setPendingSelection(null)}
                  className="ps-btn-secondary px-5 py-2.5 text-xs font-geist lowercase whitespace-nowrap"
                >
                  cancel
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleConfirmSelection}
                  className="ps-btn-primary px-6 py-2.5 text-xs font-geist lowercase whitespace-nowrap"
                >
                  {submitting ? "locking selection..." : "confirm and lock selection"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
