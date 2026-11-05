"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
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
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  AlertCircle,
  ExternalLink,
  RotateCcw,
  Check,
  SlidersHorizontal
} from "lucide-react";
import Footer from "@/src/components/Footer";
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
    announcementTitle: "NOVA 2026 Problem Statement Allocation Protocol",
    announcementMessage: "Problem Statements are guarded under embargo until official reveal by the Hackathon Conveners.",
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
      setErrorMessage("Please enter both your team name and team leader name.");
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
    const brief = `# ${ps.title}\n\nTrack: ${ps.trackName}\nCategory: ${ps.category}\nDifficulty: ${ps.difficulty}\n\n## Executive Summary\n${ps.summary}\n\n## Problem Context & Background\n${ps.description}\n\n## Core Objectives\n${ps.objectives.map((o, idx) => `${idx + 1}. ${o}`).join("\n")}\n\n## Mandatory Deliverables\n${ps.deliverables.map((d, idx) => `${idx + 1}. ${d}`).join("\n")}\n\n## Technical Constraints\n${ps.constraints.map((c) => `- ${c}`).join("\n")}\n\n## Evaluation Rubric\n${ps.evaluationCriteria.map((e) => `- ${e.title} (${e.weight}): ${e.description}`).join("\n")}\n\n---\nNOVA 2026 · Invent the Infinite · International Innovation Program & Dubai Hackathon\n`;

    navigator.clipboard.writeText(brief);
    setCopiedId(true);
    triggerToast("Problem statement brief copied to clipboard (Markdown)");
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
        ps.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ps.tagline.toLowerCase().includes(searchQuery.toLowerCase());
      return matchTrack && matchQuery;
    });
  }, [statements, selectedTrackFilter, searchQuery]);

  return (
    <div className="relative min-h-screen bg-[#010101] text-white flex flex-col justify-between overflow-x-hidden pt-28 sm:pt-36">
      {/* ── Background Starfield & Subtle Cosmic Noise ── */}
      <div
        className="absolute inset-0 opacity-[0.14] pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 20px 40px,#fff,transparent),
            radial-gradient(1px 1px at 80px 120px,#fff,transparent),
            radial-gradient(1px 1px at 150px 60px,#fff,transparent),
            radial-gradient(1px 1px at 220px 180px,#fff,transparent),
            radial-gradient(1.5px 1.5px at 60px 200px,#fff,transparent),
            radial-gradient(1px 1px at 300px 90px,#fff,transparent)
          `,
          backgroundRepeat: "repeat",
          backgroundSize: "340px 240px",
        }}
      />

      {/* Atmospheric lighting glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-white/[0.02] rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none z-0 opacity-40" />

      {/* Toast Notification */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed top-24 right-6 z-50 liquid-glass border border-emerald-500/30 text-white px-5 py-3.5 rounded-2xl flex items-center gap-3 text-sm shadow-2xl backdrop-blur-xl"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span className="font-geist text-stone-200 text-xs sm:text-sm">{successToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 flex-1 flex flex-col pb-20">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-8 no-print">
          <Link
            href="/"
            className="font-mono text-[10px] md:text-xs tracking-widest text-stone-400 hover:text-white transition-colors uppercase flex items-center gap-2 group"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            <span>Return to Home</span>
          </Link>

          <span className="font-mono text-[10px] md:text-xs tracking-widest text-white/40 uppercase">
            NOVA 2026 // ALLOCATION SYSTEM
          </span>
        </div>

        {/* Page Hero Header */}
        <div className="mb-12 border-b border-white/5 pb-10 no-print">
          <span className="font-mono text-xs md:text-sm tracking-[0.35em] text-white/50 uppercase mb-4 block">
            INTERNATIONAL INNOVATION HACKATHON
          </span>
          <h1 className="font-garamond text-4xl sm:text-6xl md:text-7xl font-normal text-white uppercase tracking-tight leading-tight">
            PROBLEM STATEMENTS
          </h1>
          <p className="font-geist text-stone-300 font-light text-base sm:text-lg max-w-3xl mt-4 leading-relaxed">
            Official challenge reveal and team allocation portal. Authenticate your team credentials, inspect comprehensive challenge specifications, and lock in your project statement for the Dubai Grand Finale qualifiers.
          </p>

          {/* Telemetry Status Strip */}
          <div className="mt-8 liquid-glass rounded-2xl p-4 border border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span className={`w-2 h-2 rounded-full ${settings.isRevealed ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" : "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]"}`} />
                <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-stone-300">
                  {settings.isRevealed ? "PORTAL LIVE & REVEALED" : "EMBARGO ACTIVE · SEALED"}
                </span>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[10px] md:text-xs text-white/40 tracking-wider uppercase">
                <span>CONVENER SYNC:</span>
                <span className="text-white/70">6S ACTIVE</span>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              {isIdentified ? (
                <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-mono">
                  <Users className="w-3.5 h-3.5 text-white/70" />
                  <span className="text-white font-semibold uppercase">{teamName}</span>
                  <span className="text-white/40 hidden sm:inline">({leaderName})</span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="ml-2 text-stone-400 hover:text-white underline cursor-pointer uppercase text-[10px] tracking-wider transition-colors"
                    title="Switch or log out team"
                  >
                    Switch
                  </button>
                </div>
              ) : (
                <span className="font-mono text-[10px] md:text-xs text-white/50 tracking-wider uppercase">
                  GUEST SESSION · CHECK-IN REQUIRED
                </span>
              )}

              {currentSelection && (
                <span className="px-3 py-1.5 rounded-full font-mono text-[10px] md:text-xs uppercase tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  STATEMENT ALLOCATED
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── STAGE 1: TEAM AUTHENTICATION / CHECK-IN GATE ────────── */}
        {!isIdentified && (
          <div className="flex-1 flex items-center justify-center py-6 no-print">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="liquid-glass rounded-3xl p-8 sm:p-12 border border-white/10 w-full max-w-xl mx-auto shadow-2xl relative"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center text-white mb-6 mx-auto">
                <ShieldCheck className="w-7 h-7 text-white/90" />
              </div>

              <div className="text-center mb-8">
                <span className="font-mono text-xs tracking-[0.28em] text-white/50 uppercase block mb-2">
                  PARTICIPANT CREDENTIALS
                </span>
                <h2 className="font-garamond text-3xl sm:text-4xl text-white font-normal uppercase tracking-wide">
                  AUTHENTICATE YOUR TEAM
                </h2>
                <p className="font-geist text-stone-300 font-light text-sm max-w-md mx-auto mt-3 leading-relaxed">
                  Enter your registered team and team leader details to unlock challenge specifications and record your team’s selection.
                </p>
              </div>

              {errorMessage && (
                <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-3">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleIdentifyTeam} className="flex flex-col gap-5 font-geist">
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2 block">
                    Team Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    placeholder="e.g. Neural Nexus"
                    className="w-full bg-black/60 border border-white/10 focus:border-white/40 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-stone-600 focus:outline-none transition-colors font-geist"
                  />
                </div>

                <div>
                  <label className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2 block">
                    Team Leader Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={leaderName}
                    onChange={(e) => setLeaderName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-black/60 border border-white/10 focus:border-white/40 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-stone-600 focus:outline-none transition-colors font-geist"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2 block">
                      Leader Contact / Phone
                    </label>
                    <input
                      type="text"
                      value={leaderContact}
                      onChange={(e) => setLeaderContact(e.target.value)}
                      placeholder="+971 or +91..."
                      className="w-full bg-black/60 border border-white/10 focus:border-white/40 rounded-xl px-4 py-3.5 text-sm text-white placeholder:text-stone-600 focus:outline-none transition-colors font-geist"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs uppercase tracking-widest text-stone-400 mb-2 block">
                      Team Members Count
                    </label>
                    <select
                      value={membersCount}
                      onChange={(e) => setMembersCount(Number(e.target.value))}
                      className="w-full bg-black/60 border border-white/10 focus:border-white/40 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none transition-colors font-geist cursor-pointer"
                    >
                      <option value={2} className="bg-stone-900 text-white">2 Members</option>
                      <option value={3} className="bg-stone-900 text-white">3 Members</option>
                      <option value={4} className="bg-stone-900 text-white">4 Members</option>
                      <option value={5} className="bg-stone-900 text-white">5 Members</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-3 py-4 rounded-full bg-white hover:bg-stone-200 text-stone-950 font-mono text-xs uppercase font-bold tracking-widest transition-all duration-300 shadow-xl cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Enter Portal & Access Challenges</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="font-mono text-[10px] text-white/40 tracking-wider uppercase text-center mt-2">
                  Persisted Session · Resume on any device at any time
                </p>
              </form>
            </motion.div>
          </div>
        )}

        {/* ── STAGE 2: EMBARGO COUNTDOWN HUD (Identified, but Hidden) ── */}
        {isIdentified && !settings.isRevealed && !currentSelection && (
          <div className="flex-1 flex flex-col items-center justify-center py-8 no-print">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="liquid-glass rounded-3xl p-8 sm:p-14 border border-white/10 w-full max-w-3xl text-center shadow-2xl relative overflow-hidden"
            >
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25 mb-6">
                <Clock className="w-3.5 h-3.5" />
                <span>EMBARGO SEALED · OFFICIAL UNVEILING PENDING</span>
              </div>

              <h2 className="font-garamond text-3xl sm:text-5xl md:text-6xl text-white font-normal uppercase tracking-tight mb-4">
                CHALLENGES UNVEILING IN
              </h2>

              <p className="font-geist font-light text-stone-300 text-sm sm:text-base max-w-xl mx-auto mb-10 leading-relaxed">
                {settings.announcementMessage || "The hackathon problem statements are currently sealed under embargo. The terminal will automatically unlock the moment conveners trigger the live reveal."}
              </p>

              {/* Mathematical 4-Column Countdown Grid */}
              <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-lg mx-auto mb-10">
                <div className="liquid-glass rounded-2xl p-4 sm:p-6 border border-white/10 text-center">
                  <div className="font-mono text-3xl sm:text-5xl md:text-6xl font-light text-white tabular-nums tracking-tight">
                    {String(countdown.days).padStart(2, "0")}
                  </div>
                  <span className="font-mono text-[9px] sm:text-[10px] text-white/40 uppercase tracking-[0.25em] block mt-2">
                    DAYS
                  </span>
                </div>

                <div className="liquid-glass rounded-2xl p-4 sm:p-6 border border-white/10 text-center">
                  <div className="font-mono text-3xl sm:text-5xl md:text-6xl font-light text-white tabular-nums tracking-tight">
                    {String(countdown.hours).padStart(2, "0")}
                  </div>
                  <span className="font-mono text-[9px] sm:text-[10px] text-white/40 uppercase tracking-[0.25em] block mt-2">
                    HOURS
                  </span>
                </div>

                <div className="liquid-glass rounded-2xl p-4 sm:p-6 border border-white/10 text-center">
                  <div className="font-mono text-3xl sm:text-5xl md:text-6xl font-light text-white tabular-nums tracking-tight">
                    {String(countdown.minutes).padStart(2, "0")}
                  </div>
                  <span className="font-mono text-[9px] sm:text-[10px] text-white/40 uppercase tracking-[0.25em] block mt-2">
                    MINUTES
                  </span>
                </div>

                <div className="liquid-glass rounded-2xl p-4 sm:p-6 border border-white/10 text-center">
                  <div className="font-mono text-3xl sm:text-5xl md:text-6xl font-light text-white tabular-nums tracking-tight">
                    {String(countdown.seconds).padStart(2, "0")}
                  </div>
                  <span className="font-mono text-[9px] sm:text-[10px] text-white/40 uppercase tracking-[0.25em] block mt-2">
                    SECONDS
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl liquid-glass border border-white/5 flex items-center justify-between gap-4 max-w-md mx-auto text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-stone-400 tracking-wider">LIVE SYNC EVERY 6S</span>
                </div>
                <span className="text-white uppercase font-semibold">{teamName} VERIFIED</span>
              </div>
            </motion.div>
          </div>
        )}

        {/* ── STAGE 3: ALLOCATED & LOCKED CARD (Team already made selection) ── */}
        {isIdentified && currentSelection && (
          <div className="space-y-8 mb-16 print-area">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="liquid-glass rounded-3xl p-6 sm:p-10 md:p-12 border border-emerald-500/25 shadow-2xl relative overflow-hidden"
            >
              {/* Dossier Header Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>ALLOCATION CONFIRMED & REGISTERED</span>
                  </div>
                  <span className="font-mono text-xs text-white/50 block uppercase tracking-wider">
                    TEAM: {currentSelection.teamName} · LEADER: {currentSelection.leaderName} {currentSelection.membersCount ? `· ${currentSelection.membersCount} MEMBERS` : ""}
                  </span>
                  <h2 className="font-garamond text-3xl sm:text-4xl md:text-5xl text-white font-normal uppercase tracking-tight mt-2 leading-tight">
                    {currentSelection.psTitle}
                  </h2>
                </div>

                <div className="flex items-center gap-3 shrink-0 flex-wrap no-print">
                  {selectedStatement && (
                    <button
                      type="button"
                      onClick={() => copyMarkdownBrief(selectedStatement)}
                      className="px-4 py-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 font-mono text-xs text-white uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Copy className="w-3.5 h-3.5 text-white/70" />
                      <span>{copiedId ? "COPIED BRIEF" : "COPY BRIEF (MD)"}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-4 py-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 font-mono text-xs text-white uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Printer className="w-3.5 h-3.5 text-white/70" />
                    <span>PRINT DOSSIER</span>
                  </button>

                  {settings.allowReselection && (
                    <button
                      type="button"
                      onClick={() => setCurrentSelection(null)}
                      className="px-4 py-2.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 font-mono text-xs text-white uppercase tracking-widest transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>CHANGE STATEMENT</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Full Problem Statement Dossier */}
              {selectedStatement ? (
                <div className="mt-8 space-y-8 font-geist">
                  {/* Metadata Tags */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/80">
                      {selectedStatement.trackName}
                    </span>
                    <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full text-white/80">
                      {selectedStatement.category}
                    </span>
                    <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full text-stone-300">
                      DIFFICULTY: {selectedStatement.difficulty}
                    </span>
                  </div>

                  {/* Tagline */}
                  {selectedStatement.tagline && (
                    <div className="font-mono text-xs sm:text-sm text-stone-400 tracking-wider uppercase border-l-2 border-white/30 pl-4 py-1">
                      {selectedStatement.tagline}
                    </div>
                  )}

                  {/* Summary */}
                  <div className="print-break-inside-avoid">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">
                      EXECUTIVE SUMMARY
                    </h3>
                    <p className="font-geist text-base sm:text-lg text-white/90 leading-relaxed font-light">
                      {selectedStatement.summary}
                    </p>
                  </div>

                  {/* Description / Background */}
                  <div className="print-break-inside-avoid">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">
                      PROBLEM CONTEXT & SCOPE
                    </h3>
                    <p className="font-geist text-sm sm:text-base text-stone-300 leading-relaxed font-light whitespace-pre-line">
                      {selectedStatement.description}
                    </p>
                  </div>

                  {/* Core Objectives & Deliverables (Two Columns) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/10 print-break-inside-avoid">
                    <div className="liquid-glass rounded-2xl p-6 border border-white/5">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        CORE OBJECTIVES
                      </h3>
                      <ul className="space-y-3 font-geist text-sm text-stone-300 font-light">
                        {selectedStatement.objectives.map((obj, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="font-mono text-xs text-white/40 mt-0.5 shrink-0">
                              0{i + 1}
                            </span>
                            <span className="leading-relaxed">{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="liquid-glass rounded-2xl p-6 border border-white/5">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        MANDATORY DELIVERABLES
                      </h3>
                      <ul className="space-y-3 font-geist text-sm text-stone-300 font-light">
                        {selectedStatement.deliverables.map((del, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="font-mono text-xs text-white/40 mt-0.5 shrink-0">
                              0{i + 1}
                            </span>
                            <span className="leading-relaxed">{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Technical Constraints */}
                  {selectedStatement.constraints && selectedStatement.constraints.length > 0 && (
                    <div className="pt-6 border-t border-white/10 print-break-inside-avoid">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-3">
                        TECHNICAL CONSTRAINTS & STACK LIMITS
                      </h3>
                      <ul className="space-y-2 font-geist text-sm text-stone-300 font-light list-disc pl-5">
                        {selectedStatement.constraints.map((c, i) => (
                          <li key={i} className="leading-relaxed">{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Evaluation Rubric Matrix */}
                  {selectedStatement.evaluationCriteria && selectedStatement.evaluationCriteria.length > 0 && (
                    <div className="pt-6 border-t border-white/10 print-break-inside-avoid">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-mono text-xs uppercase tracking-widest text-white/50">
                          EVALUATION CRITERIA & WEIGHTS
                        </h3>
                        <span className="font-mono text-[10px] text-white/40 tracking-wider uppercase">
                          TOTAL WEIGHT: 100%
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        {selectedStatement.evaluationCriteria.map((ec, idx) => (
                          <div key={idx} className="liquid-glass rounded-xl p-4 border border-white/5 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-geist text-xs text-white font-medium">{ec.title}</span>
                                <span className="font-mono text-xs text-white bg-white/10 border border-white/15 px-2 py-0.5 rounded-full font-bold">
                                  {ec.weight}
                                </span>
                              </div>
                              <p className="font-geist text-xs text-stone-400 font-light leading-relaxed">
                                {ec.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Resources Links */}
                  {selectedStatement.resources && selectedStatement.resources.length > 0 && (
                    <div className="pt-6 border-t border-white/10 print-break-inside-avoid no-print">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-3">
                        OFFICIAL REFERENCE RESOURCES & DATASETS
                      </h3>
                      <div className="flex items-center gap-3 flex-wrap">
                        {selectedStatement.resources.map((res, i) => (
                          <a
                            key={i}
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-stone-300 hover:text-white transition-all"
                          >
                            <span>{res.title}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-white/50" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center font-geist text-stone-400">
                  Allocated to {currentSelection.psTitle}. Synchronizing challenge details...
                </div>
              )}
            </motion.div>
          </div>
        )}

        {/* ── STAGE 4: STATEMENTS GALLERY & SELECTION (Revealed & Looking to select) ── */}
        {isIdentified && settings.isRevealed && !currentSelection && (
          <div className="space-y-8 no-print">
            {/* Header & Filter Controls Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
              <div>
                <span className="font-mono text-xs text-white/50 uppercase tracking-[0.25em] block mb-1">
                  OFFICIAL HACKATHON REVEAL
                </span>
                <h2 className="font-garamond text-3xl sm:text-4xl text-white font-normal uppercase tracking-wide">
                  SELECT YOUR CHALLENGE
                </h2>
              </div>

              {/* Search & Track Filters */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search challenges..."
                    className="bg-black/60 border border-white/10 focus:border-white/40 rounded-full pl-10 pr-4 py-2.5 text-xs font-geist text-white placeholder:text-stone-500 focus:outline-none transition-colors w-full sm:w-64"
                  />
                </div>

                {/* Track Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                  {[
                    { id: "all", label: "ALL TRACKS" },
                    { id: "track-a", label: "TRACK A" },
                    { id: "track-b", label: "TRACK B" },
                    { id: "track-c", label: "TRACK C" }
                  ].map((track) => {
                    const isActive = selectedTrackFilter === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setSelectedTrackFilter(track.id)}
                        className={`font-mono text-[10px] md:text-xs uppercase tracking-wider px-3.5 py-2 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                          isActive
                            ? "bg-white text-stone-950 font-bold shadow-md"
                            : "bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white"
                        }`}
                      >
                        {track.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-3">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Statements List Grid */}
            <div className="grid grid-cols-1 gap-6">
              {filteredStatements.length === 0 ? (
                <div className="liquid-glass rounded-3xl p-16 text-center border border-white/10">
                  <p className="font-geist text-stone-400 text-base">
                    No problem statements found matching your search filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedTrackFilter("all");
                    }}
                    className="mt-4 px-5 py-2 rounded-full border border-white/15 bg-white/5 font-mono text-xs uppercase tracking-widest text-white hover:bg-white/10 transition-all cursor-pointer"
                  >
                    Clear Filter
                  </button>
                </div>
              ) : (
                filteredStatements.map((ps) => {
                  const isExpanded = expandedStatementId === ps.id;

                  return (
                    <motion.div
                      key={ps.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="liquid-glass rounded-3xl p-6 sm:p-8 md:p-10 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-xl flex flex-col justify-between"
                    >
                      <div>
                        {/* Meta Tags Row */}
                        <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase bg-white/10 border border-white/15 px-3 py-1 rounded-full text-white font-medium">
                              {ps.trackName}
                            </span>
                            <span className="font-mono text-[10px] md:text-xs tracking-wider uppercase bg-white/5 border border-white/10 px-3 py-1 rounded-full text-stone-300">
                              {ps.category}
                            </span>
                            <span className="font-mono text-[10px] md:text-xs tracking-wider uppercase px-2.5 py-1 rounded-full border border-white/10 text-white/60">
                              {ps.difficulty}
                            </span>
                          </div>

                          {ps.teamsCount !== undefined && ps.teamsCount > 0 && (
                            <span className="font-mono text-[10px] text-white/50 uppercase tracking-wider">
                              {ps.teamsCount} {ps.teamsCount === 1 ? "TEAM" : "TEAMS"} REGISTERED
                            </span>
                          )}
                        </div>

                        {/* Title & Tagline */}
                        <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal tracking-wide mt-2 mb-2 leading-snug">
                          {ps.title}
                        </h3>
                        {ps.tagline && (
                          <span className="font-mono text-xs text-white/50 uppercase tracking-wider block mb-4">
                            {ps.tagline}
                          </span>
                        )}

                        {/* Summary */}
                        <p className="font-geist font-light text-stone-300 text-sm sm:text-base leading-relaxed mb-6">
                          {ps.summary}
                        </p>

                        {/* Accordion Specification View */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden pt-6 border-t border-white/10 space-y-6 text-sm font-geist"
                            >
                              <div>
                                <h4 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">
                                  CHALLENGE CONTEXT & SCOPE
                                </h4>
                                <p className="font-geist text-sm text-stone-300 font-light leading-relaxed whitespace-pre-line">
                                  {ps.description}
                                </p>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="liquid-glass rounded-2xl p-5 border border-white/5">
                                  <h4 className="font-mono text-xs uppercase tracking-widest text-white mb-3">
                                    CORE OBJECTIVES
                                  </h4>
                                  <ul className="space-y-2 font-geist text-xs text-stone-300 font-light">
                                    {ps.objectives.map((obj, i) => (
                                      <li key={i} className="flex items-start gap-2.5">
                                        <span className="font-mono text-white/40 mt-0.5">•</span>
                                        <span>{obj}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="liquid-glass rounded-2xl p-5 border border-white/5">
                                  <h4 className="font-mono text-xs uppercase tracking-widest text-white mb-3">
                                    EXPECTED DELIVERABLES
                                  </h4>
                                  <ul className="space-y-2 font-geist text-xs text-stone-300 font-light">
                                    {ps.deliverables.map((del, i) => (
                                      <li key={i} className="flex items-start gap-2.5">
                                        <span className="font-mono text-white/40 mt-0.5">•</span>
                                        <span>{del}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {ps.constraints && ps.constraints.length > 0 && (
                                <div>
                                  <h4 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-2">
                                    TECHNICAL CONSTRAINTS
                                  </h4>
                                  <ul className="space-y-1.5 font-geist text-xs text-stone-400 font-light list-disc pl-4">
                                    {ps.constraints.map((c, i) => (
                                      <li key={i}>{c}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {ps.evaluationCriteria && ps.evaluationCriteria.length > 0 && (
                                <div>
                                  <h4 className="font-mono text-xs uppercase tracking-widest text-white/50 mb-3">
                                    EVALUATION CRITERIA & RUBRIC
                                  </h4>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                                    {ps.evaluationCriteria.map((ec, idx) => (
                                      <div key={idx} className="liquid-glass rounded-xl p-3 border border-white/5">
                                        <div className="flex justify-between items-center mb-1 font-geist text-xs">
                                          <span className="text-white font-medium">{ec.title}</span>
                                          <span className="font-mono text-white font-bold">{ec.weight}</span>
                                        </div>
                                        <span className="text-[11px] text-stone-400 block font-light leading-snug">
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
                      <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/10 flex-wrap gap-4">
                        <button
                          type="button"
                          onClick={() => setExpandedStatementId(isExpanded ? null : ps.id)}
                          className="font-mono text-xs uppercase tracking-widest text-stone-400 hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors py-1"
                        >
                          {isExpanded ? (
                            <>
                              <ChevronUp className="w-3.5 h-3.5" />
                              <span>COLLAPSE SPECIFICATION</span>
                            </>
                          ) : (
                            <>
                              <ChevronDown className="w-3.5 h-3.5" />
                              <span>VIEW FULL SPECIFICATION</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => setPendingSelection(ps)}
                          className="px-6 py-3 rounded-full bg-white hover:bg-stone-200 text-stone-950 font-mono text-xs uppercase font-bold tracking-widest transition-all duration-300 shadow-xl cursor-pointer flex items-center gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>SELECT THIS PROBLEM STATEMENT</span>
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ── CONFIRMATION MODAL ── */}
        <AnimatePresence>
          {pendingSelection && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="liquid-glass rounded-3xl p-8 sm:p-10 border border-white/20 w-full max-w-lg shadow-2xl relative"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] md:text-xs tracking-widest text-white/50 uppercase block">
                      CONFIRMATION PROTOCOL
                    </span>
                    <h3 className="font-garamond text-2xl text-white font-normal uppercase tracking-wide">
                      LOCK IN STATEMENT
                    </h3>
                  </div>
                </div>

                <div className="liquid-glass rounded-2xl p-5 mb-6 border border-white/10">
                  <span className="font-mono text-[10px] tracking-widest uppercase bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full text-white inline-block mb-2">
                    {pendingSelection.trackName}
                  </span>
                  <h4 className="font-serif text-xl text-white font-normal mb-1">
                    {pendingSelection.title}
                  </h4>
                  <p className="font-geist text-xs text-stone-400 font-light mt-2 line-clamp-2">
                    {pendingSelection.summary}
                  </p>
                </div>

                <div className="p-4 rounded-xl liquid-glass border border-white/5 mb-6 text-xs font-geist text-stone-300 font-light leading-relaxed">
                  Notice: Confirming this selection records this statement to Team <span className="font-semibold text-white uppercase">{teamName}</span>. Your mentors and evaluators will evaluate your project against these deliverables.
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => setPendingSelection(null)}
                    className="px-5 py-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 font-mono text-xs text-white uppercase tracking-widest transition-all cursor-pointer disabled:opacity-50"
                  >
                    CANCEL
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleConfirmSelection}
                    className="px-6 py-2.5 rounded-full bg-white hover:bg-stone-200 text-stone-950 font-mono text-xs uppercase font-bold tracking-widest transition-all cursor-pointer disabled:opacity-50 flex items-center gap-2 shadow-lg"
                  >
                    {submitting ? "LOCKING..." : "CONFIRM & LOCK STATEMENT"}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Website Standard Footer */}
      <div className="no-print">
        <Footer />
      </div>
    </div>
  );
}
