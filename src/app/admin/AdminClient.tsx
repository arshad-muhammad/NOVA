"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ShieldAlert,
  KeyRound,
  BarChart3,
  Mail,
  Users,
  Calendar,
  Lock,
  Unlock,
  Trash2,
  Edit,
  Plus,
  LogOut,
  RefreshCw,
  UserCheck,
  Shield,
  UserPlus,
  X,
  FileCode2
} from "lucide-react";
import AdminProblemStatements from "./AdminProblemStatements";

const DEFAULT_MANAGER_PERMISSIONS = {
  role: "manager",
  tabs: {
    analytics: { view: true },
    contacts: { view: true, edit: true, delete: false },
    team: { view: true, edit: true, delete: false },
    events: { view: true, edit: true, delete: false },
    problem_statements: { view: true, edit: true, delete: false },
    managers: { view: false, edit: false, delete: false }
  },
  can_manage_managers: false
};

export default function AdminClient() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  
  // Login form states
  const [loginMode, setLoginMode] = useState<"master" | "manager">("master");
  const [keyInput, setKeyInput] = useState("");
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Authenticated User Info
  const [userRole, setUserRole] = useState<"master" | "manager">("master");
  const [userNameDisplay, setUserNameDisplay] = useState("Master Admin");
  const [userPermissions, setUserPermissions] = useState<any>({
    role: "master",
    tabs: {
      analytics: { view: true },
      contacts: { view: true, edit: true, delete: true },
      team: { view: true, edit: true, delete: true },
      events: { view: true, edit: true, delete: true },
      problem_statements: { view: true, edit: true, delete: true },
      managers: { view: true, edit: true, delete: true }
    },
    can_manage_managers: true
  });

  const [activeTab, setActiveTab] = useState<"analytics" | "contacts" | "team" | "events" | "problem_statements" | "managers">("analytics");
  const [selectedTrackSubTab, setSelectedTrackSubTab] = useState<"all" | "track-a" | "track-b" | "track-c">("all");

  // Data states
  const [analyticsData, setAnalyticsData] = useState<any>({ totalViews: 0, uniqueViewers: 0, topPages: [], recentLogs: [] });
  const [contactsData, setContactsData] = useState<any[]>([]);
  const [teamData, setTeamData] = useState<any[]>([]);
  const [eventsData, setEventsData] = useState<any[]>([]);
  const [managersData, setManagersData] = useState<any[]>([]);
  const [psData, setPsData] = useState<any[]>([]);
  const [psSettings, setPsSettings] = useState<any>({
    isRevealed: false,
    revealTimestamp: "2026-11-12T09:00:00.000Z",
    allowReselection: true,
    announcementTitle: "NOVA 2026 Problem Statement Allocation Protocol",
    announcementMessage: "Problem Statements are guarded under embargo until official reveal."
  });
  const [psSelections, setPsSelections] = useState<any[]>([]);
  const [psStats, setPsStats] = useState<any>({ totalStatements: 0, revealedStatements: 0, totalTeams: 0, categoryBreakdown: {} });

  const [loadingData, setLoadingData] = useState(false);

  // Modals & Form states
  const [showMemberModal, setShowMemberModal] = useState(false);
  const [editingMember, setEditingMember] = useState<any | null>(null);
  const [memberForm, setMemberForm] = useState({
    id: "",
    name: "",
    role: "",
    org: "sh" as "sh" | "mtc",
    orgName: "KVGCE Sphere Hive",
    memberId: "",
    status: "LEAD",
    securityLevel: "LEVEL 5 (SYSOP)",
    tagline: "ROOT LAYER // EXECUTION PROTOCOL",
    joined: "AUG 2026",
    image: "",
    imagePosition: "center",
    sort_order: 0
  });

  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any | null>(null);
  const [eventForm, setEventForm] = useState({
    id: "",
    track_id: "track-a",
    title: "",
    event_date: "",
    location: "",
    format: "Roadshow",
    is_locked: true,
    description: "",
    registration_link: "",
    ps_link: ""
  });

  // Manager CRUD Modal state
  const [showManagerModal, setShowManagerModal] = useState(false);
  const [editingManager, setEditingManager] = useState<any | null>(null);
  const [managerForm, setManagerForm] = useState({
    id: 0,
    username: "",
    name: "",
    password: "",
    permissions: DEFAULT_MANAGER_PERMISSIONS
  });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      setIsCheckingAuth(true);
      const res = await fetch("/api/admin/auth");
      const data = await res.json();
      if (data.authenticated) {
        setIsAuthenticated(true);
        setUserRole(data.role || "master");
        setUserNameDisplay(data.username || "Admin");
        if (data.permissions) setUserPermissions(data.permissions);
        fetchAllData(data.role === "master");
      } else {
        setIsAuthenticated(false);
      }
    } catch (e) {
      setIsAuthenticated(false);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);

    const bodyData = loginMode === "master" ? { key: keyInput } : { username: usernameInput, password: passwordInput };

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyData)
      });
      const data = await res.json();

      if (data.success) {
        setIsAuthenticated(true);
        setUserRole(data.role || "master");
        setUserNameDisplay(data.username || "Admin");
        if (data.permissions) setUserPermissions(data.permissions);
        fetchAllData(data.role === "master");
      } else {
        setLoginError(data.message || "Invalid authentication credentials");
      }
    } catch (err) {
      setLoginError("Failed to authenticate with server");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } catch (e) {}
    setIsAuthenticated(false);
    setKeyInput("");
    setUsernameInput("");
    setPasswordInput("");
  };

  const fetchAllData = async (isMaster: boolean = userRole === "master") => {
    setLoadingData(true);
    try {
      const promises: Promise<any>[] = [
        fetch("/api/admin/analytics").then(r => r.json()),
        fetch("/api/admin/contacts").then(r => r.json()),
        fetch("/api/admin/team").then(r => r.json()),
        fetch("/api/admin/events").then(r => r.json()),
        fetch("/api/admin/problem-statements").then(r => r.json())
      ];

      if (isMaster) {
        promises.push(fetch("/api/admin/managers").then(r => r.json()));
      }

      const [anRes, conRes, teamRes, evRes, psRes, mgrRes] = await Promise.all(promises);

      if (anRes?.success) setAnalyticsData(anRes.data);
      if (conRes?.success) setContactsData(conRes.contacts);
      if (teamRes?.success) setTeamData(teamRes.team);
      if (evRes?.success) setEventsData(evRes.events);
      if (psRes?.success) {
        setPsData(psRes.statements || []);
        if (psRes.settings) setPsSettings(psRes.settings);
        if (psRes.selections) setPsSelections(psRes.selections);
        if (psRes.stats) setPsStats(psRes.stats);
      }
      if (mgrRes?.success) setManagersData(mgrRes.managers);
    } catch (err) {
      console.error("Failed to fetch admin data:", err);
    } finally {
      setLoadingData(false);
    }
  };

  // Contact status actions
  const handleUpdateContactStatus = async (id: number, status: "pending" | "resolved") => {
    if (!canEdit("contacts")) return alert("Permission denied: You do not have permission to edit contact status.");
    try {
      await fetch("/api/admin/contacts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status })
      });
      setContactsData(contactsData.map(c => c.id === id ? { ...c, status } : c));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteContact = async (id: number) => {
    if (!canDelete("contacts")) return alert("Permission denied: You do not have permission to delete contact submissions.");
    if (!confirm("Are you sure you want to delete this submission?")) return;
    try {
      await fetch(`/api/admin/contacts?id=${id}`, { method: "DELETE" });
      setContactsData(contactsData.filter(c => c.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  // Team Member CRUD actions
  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEdit("team")) return alert("Permission denied: You do not have permission to edit team members.");
    const method = editingMember ? "PUT" : "POST";
    try {
      const res = await fetch("/api/admin/team", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(memberForm)
      });
      const data = await res.json();
      if (data.success) {
        setShowMemberModal(false);
        setEditingMember(null);
        fetchAllData();
      } else {
        alert(data.message || "Failed to save team member");
      }
    } catch (e) {
      alert("Error saving member");
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (!canDelete("team")) return alert("Permission denied: You do not have permission to delete team members.");
    if (!confirm(`Are you sure you want to delete member ${id}?`)) return;
    try {
      await fetch(`/api/admin/team?id=${id}`, { method: "DELETE" });
      setTeamData(teamData.filter(m => m.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const openMemberModal = (member?: any) => {
    if (member) {
      setEditingMember(member);
      setMemberForm({ ...member });
    } else {
      setEditingMember(null);
      setMemberForm({
        id: "new-member-" + Date.now(),
        name: "",
        role: "",
        org: "sh",
        orgName: "KVGCE Sphere Hive",
        memberId: "sh" + Math.floor(Math.random() * 900 + 100),
        status: "CORE",
        securityLevel: "LEVEL 4",
        tagline: "ROOT LAYER // EXECUTION PROTOCOL",
        joined: "AUG 2026",
        image: "https://ik.imagekit.io/zwyhhdykxi/spherehive/team/yjgqsqpexur3bcwixamg.jpg?tr=w-1280,q-75,f-auto",
        imagePosition: "center",
        sort_order: teamData.length
      });
    }
    setShowMemberModal(true);
  };

  // Event CRUD actions
  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEdit("events")) return alert("Permission denied: You do not have permission to edit events.");
    const method = editingEvent ? "PUT" : "POST";
    try {
      const res = await fetch("/api/admin/events", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventForm)
      });
      const data = await res.json();
      if (data.success) {
        setShowEventModal(false);
        setEditingEvent(null);
        fetchAllData();
      } else {
        alert(data.message || "Failed to save event");
      }
    } catch (e) {
      alert("Error saving event");
    }
  };

  const handleToggleEventLock = async (event: any) => {
    if (!canEdit("events")) return alert("Permission denied: You do not have permission to lock/unlock events.");
    const updated = { ...event, is_locked: !event.is_locked };
    try {
      await fetch("/api/admin/events", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated)
      });
      setEventsData(eventsData.map(ev => ev.id === event.id ? updated : ev));
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!canDelete("events")) return alert("Permission denied: You do not have permission to delete events.");
    if (!confirm(`Are you sure you want to delete event ${id}?`)) return;
    try {
      await fetch(`/api/admin/events?id=${id}`, { method: "DELETE" });
      setEventsData(eventsData.filter(ev => ev.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const openEventModal = (ev?: any) => {
    if (ev) {
      setEditingEvent(ev);
      setEventForm({
        id: ev.id,
        track_id: ev.track_id,
        title: ev.title,
        event_date: ev.event_date || "",
        location: ev.location || "",
        format: ev.format || "Roadshow",
        is_locked: Boolean(ev.is_locked),
        description: ev.description || "",
        registration_link: ev.registration_link || "",
        ps_link: ev.ps_link || ""
      });
    } else {
      setEditingEvent(null);
      const defaultTrack = selectedTrackSubTab === "all" ? "track-a" : selectedTrackSubTab;
      setEventForm({
        id: "event-" + Date.now(),
        track_id: defaultTrack,
        title: "",
        event_date: "August 2026",
        location: "",
        format: defaultTrack === "track-a" ? "AI Build Sprint" : (defaultTrack === "track-b" ? "College Roadshow" : "Global Online Submission"),
        is_locked: true,
        description: "",
        registration_link: "",
        ps_link: ""
      });
    }
    setShowEventModal(true);
  };

  // Manager CRUD Actions (Master Admin Exclusive)
  const handleSaveManager = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userRole !== "master") return alert("Unauthorized: Only Master Admin can manage manager accounts.");

    const method = editingManager ? "PUT" : "POST";
    try {
      const res = await fetch("/api/admin/managers", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(managerForm)
      });
      const data = await res.json();
      if (data.success) {
        setShowManagerModal(false);
        setEditingManager(null);
        fetchAllData(true);
      } else {
        alert(data.message || "Failed to save manager");
      }
    } catch (e) {
      alert("Error saving manager");
    }
  };

  const handleDeleteManager = async (id: number) => {
    if (userRole !== "master") return alert("Unauthorized: Only Master Admin can delete managers.");
    if (!confirm("Are you sure you want to delete this manager account?")) return;
    try {
      await fetch(`/api/admin/managers?id=${id}`, { method: "DELETE" });
      setManagersData(managersData.filter(m => m.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const openManagerModal = (mgr?: any) => {
    if (mgr) {
      setEditingManager(mgr);
      let parsedPerms = DEFAULT_MANAGER_PERMISSIONS;
      try {
        parsedPerms = typeof mgr.permissions === "string" ? JSON.parse(mgr.permissions) : mgr.permissions;
      } catch (e) {}
      setManagerForm({
        id: mgr.id,
        username: mgr.username,
        name: mgr.name,
        password: "",
        permissions: parsedPerms
      });
    } else {
      setEditingManager(null);
      setManagerForm({
        id: 0,
        username: "",
        name: "",
        password: "",
        permissions: DEFAULT_MANAGER_PERMISSIONS
      });
    }
    setShowManagerModal(true);
  };

  // Permission helpers
  const canView = (tabKey: string) => {
    if (userRole === "master") return true;
    return userPermissions?.tabs?.[tabKey]?.view ?? true;
  };

  const canEdit = (tabKey: string) => {
    if (userRole === "master") return true;
    return userPermissions?.tabs?.[tabKey]?.edit ?? false;
  };

  const canDelete = (tabKey: string) => {
    if (userRole === "master") return true;
    return userPermissions?.tabs?.[tabKey]?.delete ?? false;
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-[#010101] text-white flex flex-col items-center justify-center">
        <RefreshCw className="w-8 h-8 animate-spin text-white/50 mb-4" />
        <span className="font-mono text-xs tracking-widest text-white/50 uppercase">AUTHENTICATING SESSION...</span>
      </div>
    );
  }

  // ── 1. LOGIN VIEW ──────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#010101] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="liquid-glass rounded-3xl p-8 md:p-12 border border-white/10 max-w-md w-full relative z-10 shadow-2xl"
        >
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <KeyRound className="w-7 h-7 text-white" />
            </div>
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/40 mb-1">
              NOVA CONTROL PROTOCOL
            </span>
            <h1 className="font-garamond text-3xl uppercase font-normal text-white">ADMIN PORTAL</h1>
          </div>

          {/* Login Type Switcher */}
          <div className="flex items-center p-1 bg-black/60 rounded-xl border border-white/10 mb-6">
            <button
              type="button"
              onClick={() => { setLoginMode("master"); setLoginError(""); }}
              className={`flex-1 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                loginMode === "master" ? "bg-white text-stone-950 font-bold" : "text-white/50 hover:text-white"
              }`}
            >
              Master Admin
            </button>
            <button
              type="button"
              onClick={() => { setLoginMode("manager"); setLoginError(""); }}
              className={`flex-1 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all cursor-pointer ${
                loginMode === "manager" ? "bg-white text-stone-950 font-bold" : "text-white/50 hover:text-white"
              }`}
            >
              Manager Login
            </button>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            {loginMode === "master" ? (
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs uppercase tracking-widest text-stone-400">Master Secret Key</label>
                <input
                  type="password"
                  required
                  value={keyInput}
                  onChange={(e) => setKeyInput(e.target.value)}
                  placeholder="Enter master key..."
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-white/50 transition-colors font-mono tracking-widest text-center"
                />
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-xs uppercase tracking-widest text-stone-400">Manager Username</label>
                  <input
                    type="text"
                    required
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Enter manager username..."
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none font-geist"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-mono text-xs uppercase tracking-widest text-stone-400">Password</label>
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Enter password..."
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none font-geist"
                  />
                </div>
              </>
            )}

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono text-center">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-4 rounded-xl bg-white text-stone-950 hover:bg-stone-200 font-mono text-xs uppercase font-bold tracking-widest transition-all cursor-pointer shadow-lg disabled:opacity-50 mt-2"
            >
              {loginLoading ? "AUTHENTICATING..." : loginMode === "master" ? "AUTHENTICATE MASTER ADMIN" : "MANAGER LOG IN"}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // ── 2. MASTER & MANAGER CONTROL DASHBOARD ───────────────
  return (
    <div className="min-h-screen bg-[#010101] text-white flex flex-col pt-24 pb-16 px-4 md:px-8 lg:px-12 select-none">
      
      {/* Top Header Bar */}
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-start md:items-center pb-8 border-b border-white/10 gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`w-2 h-2 rounded-full animate-pulse ${userRole === "master" ? "bg-emerald-400" : "bg-sky-400"}`} />
            <span className={`font-mono text-[10px] tracking-[0.3em] uppercase ${userRole === "master" ? "text-emerald-400" : "text-sky-400"}`}>
              {userRole === "master" ? "SINGLE ACTIVE MASTER ADMIN SESSION" : "MANAGER GRANTED SESSION"}
            </span>
          </div>
          <h1 className="font-garamond text-3xl md:text-4xl text-white uppercase font-normal flex items-center gap-3">
            <span>NOVA CONTROL HUB</span>
            <span className="font-mono text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5 font-light text-white/70">
              {userNameDisplay}
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchAllData(userRole === "master")}
            disabled={loadingData}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-colors cursor-pointer"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loadingData ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 hover:bg-rose-500/20 text-rose-300 font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>LOGOUT</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto w-full mb-8">
        <div className="flex items-center justify-start overflow-x-auto no-scrollbar gap-2 p-1.5 liquid-glass rounded-2xl border border-white/10 max-w-4xl">
          {canView("analytics") && (
            <button
              onClick={() => setActiveTab("analytics")}
              className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === "analytics" ? "bg-white text-stone-950 font-bold shadow-md" : "text-white/60 hover:text-white"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </button>
          )}

          {canView("contacts") && (
            <button
              onClick={() => setActiveTab("contacts")}
              className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === "contacts" ? "bg-white text-stone-950 font-bold shadow-md" : "text-white/60 hover:text-white"
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Contacts ({contactsData.filter(c => c.status === 'pending').length})</span>
            </button>
          )}

          {canView("team") && (
            <button
              onClick={() => setActiveTab("team")}
              className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === "team" ? "bg-white text-stone-950 font-bold shadow-md" : "text-white/60 hover:text-white"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Team DB ({teamData.length})</span>
            </button>
          )}

          {canView("events") && (
            <button
              onClick={() => setActiveTab("events")}
              className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === "events" ? "bg-white text-stone-950 font-bold shadow-md" : "text-white/60 hover:text-white"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Events ({eventsData.length})</span>
            </button>
          )}

          {canView("problem_statements") && (
            <button
              onClick={() => setActiveTab("problem_statements")}
              className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === "problem_statements" ? "bg-amber-400 text-stone-950 font-bold shadow-md" : "text-amber-400/80 hover:text-amber-300"
              }`}
            >
              <FileCode2 className="w-4 h-4" />
              <span>PS Reveal ({psData.length})</span>
            </button>
          )}

          {userRole === "master" && (
            <button
              onClick={() => setActiveTab("managers")}
              className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === "managers" ? "bg-emerald-400 text-stone-950 font-bold shadow-md" : "text-emerald-400/70 hover:text-emerald-300"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Managers ({managersData.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="max-w-7xl mx-auto w-full flex-1">
        
        {/* ── TAB 1: ANALYTICS HUB ───────────────────────────── */}
        {activeTab === "analytics" && canView("analytics") && (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="liquid-glass rounded-2xl p-6 border border-white/10 flex flex-col gap-2">
                <span className="font-mono text-xs text-white/50 uppercase tracking-widest">Total Page Views</span>
                <span className="font-garamond text-4xl text-white font-bold">{analyticsData.totalViews || 0}</span>
                <span className="font-geist text-xs text-stone-400">Total tracked URL hits in nova_analytics</span>
              </div>
              <div className="liquid-glass rounded-2xl p-6 border border-white/10 flex flex-col gap-2">
                <span className="font-mono text-xs text-white/50 uppercase tracking-widest">Unique Viewers</span>
                <span className="font-garamond text-4xl text-white font-bold">{analyticsData.uniqueViewers || 0}</span>
                <span className="font-geist text-xs text-stone-400">Unique IP hash visitors</span>
              </div>
              <div className="liquid-glass rounded-2xl p-6 border border-white/10 flex flex-col gap-2 col-span-1 sm:col-span-2 lg:col-span-1">
                <span className="font-mono text-xs text-white/50 uppercase tracking-widest">Pending Contacts</span>
                <span className="font-garamond text-4xl text-amber-400 font-bold">
                  {contactsData.filter(c => c.status === "pending").length}
                </span>
                <span className="font-geist text-xs text-stone-400">Unresolved contact form submissions</span>
              </div>
            </div>

            <div className="liquid-glass rounded-3xl p-6 border border-white/10">
              <h3 className="font-serif text-xl text-white mb-4">Top Visited Routes</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase">
                      <th className="pb-3">Route Path</th>
                      <th className="pb-3 text-right">Total Hits</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-stone-300">
                    {analyticsData.topPages.map((page: any, idx: number) => (
                      <tr key={idx} className="hover:bg-white/5">
                        <td className="py-3 font-semibold text-white">{page.path}</td>
                        <td className="py-3 text-right text-emerald-400">{page.views}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="liquid-glass rounded-3xl p-6 border border-white/10">
              <h3 className="font-serif text-xl text-white mb-4">Recent Access Logs (nova_analytics)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase">
                      <th className="pb-3">Path</th>
                      <th className="pb-3">IP Hash</th>
                      <th className="pb-3">Referrer</th>
                      <th className="pb-3 text-right">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-stone-300">
                    {analyticsData.recentLogs.map((log: any) => (
                      <tr key={log.id} className="hover:bg-white/5">
                        <td className="py-3 font-semibold text-white">{log.path}</td>
                        <td className="py-3 text-stone-400">{log.ip_hash}</td>
                        <td className="py-3 text-stone-400 truncate max-w-[200px]">{log.referrer}</td>
                        <td className="py-3 text-right text-stone-400">{new Date(log.created_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: CONTACT SUBMISSIONS (nova_contacts) ──────── */}
        {activeTab === "contacts" && canView("contacts") && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-2xl text-white">Contact Submissions ({contactsData.length})</h2>
            </div>

            {contactsData.length === 0 ? (
              <div className="liquid-glass rounded-3xl p-12 text-center text-white/40 font-mono text-xs uppercase">
                No contact submissions found in nova_contacts table.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contactsData.map((contact: any) => (
                  <div
                    key={contact.id}
                    className={`liquid-glass rounded-3xl p-6 border transition-all flex flex-col justify-between gap-4 ${
                      contact.status === "resolved" ? "border-emerald-500/20 bg-emerald-950/10" : "border-amber-500/30 bg-amber-950/10"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs text-white/40 uppercase">
                          {contact.subject || "General Inquiry"}
                        </span>
                        <span
                          className={`font-mono text-[10px] uppercase font-bold px-2.5 py-1 rounded-full ${
                            contact.status === "resolved"
                              ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                              : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          }`}
                        >
                          {contact.status}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl text-white font-medium">{contact.name}</h3>
                      <a href={`mailto:${contact.email}`} className="font-mono text-xs text-stone-400 hover:text-white underline block mb-3">
                        {contact.email}
                      </a>

                      <p className="font-geist text-xs text-stone-300 font-light leading-relaxed bg-black/40 p-3.5 rounded-xl border border-white/5">
                        "{contact.message}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-2">
                      <span className="font-mono text-[10px] text-stone-400">
                        {new Date(contact.created_at).toLocaleString()}
                      </span>
                      <div className="flex items-center gap-2">
                        {canEdit("contacts") && (
                          contact.status === "pending" ? (
                            <button
                              onClick={() => handleUpdateContactStatus(contact.id, "resolved")}
                              className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-300 font-mono text-[11px] uppercase cursor-pointer"
                            >
                              Mark Resolved
                            </button>
                          ) : (
                            <button
                              onClick={() => handleUpdateContactStatus(contact.id, "pending")}
                              className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-300 font-mono text-[11px] uppercase cursor-pointer"
                            >
                              Mark Pending
                            </button>
                          )
                        )}

                        {canDelete("contacts") && (
                          <button
                            onClick={() => handleDeleteContact(contact.id)}
                            className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-300 cursor-pointer"
                            title="Delete Submission"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 3: TEAM DIRECTORY MANAGEMENT (nova_team) ────── */}
        {activeTab === "team" && canView("team") && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif text-2xl text-white">Team Database (nova_team)</h2>
                <p className="font-geist text-xs text-stone-400">Add, edit, or remove members from KVGCE Sphere Hive and Microsoft Tech Club.</p>
              </div>
              {canEdit("team") && (
                <button
                  onClick={() => openMemberModal()}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-stone-950 hover:bg-stone-200 font-mono text-xs font-bold uppercase tracking-widest cursor-pointer shadow-lg"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD MEMBER</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamData.map((member: any) => (
                <div key={member.id} className="liquid-glass rounded-3xl p-6 border border-white/10 flex flex-col justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-white/10 shrink-0"
                    />
                    <div className="flex flex-col overflow-hidden">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-white/40">{member.memberId}</span>
                      <h3 className="font-serif text-lg text-white font-medium truncate">{member.name}</h3>
                      <span className="font-geist text-xs text-stone-300">{member.role}</span>
                      <span className="font-mono text-[10px] text-white/60 mt-1 uppercase">
                        {member.org === "sh" ? "Sphere Hive [SH]" : "Microsoft Tech Club [MTC]"}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="font-mono text-[10px] text-stone-400">{member.securityLevel}</span>
                    <div className="flex items-center gap-2">
                      {canEdit("team") && (
                        <button
                          onClick={() => openMemberModal(member)}
                          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                          title="Edit Member"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      )}
                      {canDelete("team") && (
                        <button
                          onClick={() => handleDeleteMember(member.id)}
                          className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 cursor-pointer"
                          title="Delete Member"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 4: TRACKS & EVENTS MANAGEMENT (nova_events) ── */}
        {activeTab === "events" && canView("events") && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="font-serif text-2xl text-white">Tracks & Events (nova_events)</h2>
                <p className="font-geist text-xs text-stone-400">Manage locked roadshows, qualifiers, and track events.</p>
              </div>
              {canEdit("events") && (
                <button
                  onClick={() => openEventModal()}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-stone-950 hover:bg-stone-200 font-mono text-xs font-bold uppercase tracking-widest cursor-pointer shadow-lg shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {selectedTrackSubTab === "all" ? "CREATE EVENT" : `CREATE ${selectedTrackSubTab.toUpperCase()} EVENT`}
                  </span>
                </button>
              )}
            </div>

            {/* Track Sub-Tabs */}
            <div className="flex items-center justify-start overflow-x-auto no-scrollbar gap-2 p-1.5 liquid-glass rounded-2xl border border-white/10 w-full max-w-3xl">
              <button
                onClick={() => setSelectedTrackSubTab("all")}
                className={`font-mono text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer transition-all whitespace-nowrap ${
                  selectedTrackSubTab === "all" ? "bg-white text-stone-950 font-bold shadow-md" : "text-white/60 hover:text-white"
                }`}
              >
                ALL TRACKS ({eventsData.length})
              </button>
              <button
                onClick={() => setSelectedTrackSubTab("track-a")}
                className={`font-mono text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer transition-all whitespace-nowrap ${
                  selectedTrackSubTab === "track-a" ? "bg-white text-stone-950 font-bold shadow-md" : "text-white/60 hover:text-white"
                }`}
              >
                TRACK A (IIT ROADSHOWS) ({eventsData.filter(e => e.track_id === 'track-a').length})
              </button>
              <button
                onClick={() => setSelectedTrackSubTab("track-b")}
                className={`font-mono text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer transition-all whitespace-nowrap ${
                  selectedTrackSubTab === "track-b" ? "bg-white text-stone-950 font-bold shadow-md" : "text-white/60 hover:text-white"
                }`}
              >
                TRACK B (COLLEGE ROADSHOWS) ({eventsData.filter(e => e.track_id === 'track-b').length})
              </button>
              <button
                onClick={() => setSelectedTrackSubTab("track-c")}
                className={`font-mono text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl cursor-pointer transition-all whitespace-nowrap ${
                  selectedTrackSubTab === "track-c" ? "bg-white text-stone-950 font-bold shadow-md" : "text-white/60 hover:text-white"
                }`}
              >
                TRACK C (ONLINE CHALLENGE) ({eventsData.filter(e => e.track_id === 'track-c').length})
              </button>
            </div>

            {/* Filtered Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {eventsData
                .filter(ev => selectedTrackSubTab === "all" || ev.track_id === selectedTrackSubTab)
                .map((ev: any) => (
                  <div key={ev.id} className="liquid-glass rounded-3xl p-6 border border-white/10 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs text-white/50 uppercase tracking-widest">{ev.track_id}</span>
                        <button
                          onClick={() => handleToggleEventLock(ev)}
                          disabled={!canEdit("events")}
                          className={`flex items-center gap-1.5 font-mono text-[10px] uppercase font-bold px-3 py-1 rounded-full transition-all ${
                            ev.is_locked
                              ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                          } ${!canEdit("events") ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
                        >
                          {ev.is_locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                          <span>{ev.is_locked ? "LOCKED EVENT" : "OPEN EVENT"}</span>
                        </button>
                      </div>

                      <h3 className="font-serif text-2xl text-white font-medium">{ev.title}</h3>
                      <p className="font-mono text-xs text-stone-400 mt-1">{ev.location || "TBA"} • {ev.event_date || "TBA"}</p>
                      <p className="font-geist text-xs text-stone-300 font-light mt-3 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/5">
                        {ev.description || "No description provided."}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                      <span className="font-mono text-[10px] text-stone-400">Format: {ev.format}</span>
                      <div className="flex items-center gap-2">
                        {canEdit("events") && (
                          <button
                            onClick={() => openEventModal(ev)}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                            title="Edit Event"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                        {canDelete("events") && (
                          <button
                            onClick={() => handleDeleteEvent(ev.id)}
                            className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 cursor-pointer"
                            title="Delete Event"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* ── TAB: PROBLEM STATEMENTS (PS REVEAL) ─── */}
        {activeTab === "problem_statements" && canView("problem_statements") && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="font-serif text-2xl text-amber-400 font-medium">Problem Statements & Reveal Protocol</h2>
                <p className="font-geist text-xs text-stone-400">Manage challenge statements, embargo state, live release countdown, and participant allocations.</p>
              </div>
            </div>
            <AdminProblemStatements
              canEdit={canEdit("problem_statements")}
              canDelete={canDelete("problem_statements")}
              statements={psData || []}
              settings={psSettings || {
                isRevealed: false,
                revealTimestamp: "2026-11-12T09:00:00.000Z",
                allowReselection: true,
                announcementTitle: "NOVA 2026 Problem Statement Allocation Protocol",
                announcementMessage: "Problem Statements are guarded under embargo until official reveal."
              }}
              selections={psSelections || []}
              stats={psStats || { totalStatements: 0, revealedStatements: 0, totalTeams: 0, categoryBreakdown: {} }}
              onRefresh={() => fetchAllData(userRole === "master")}
            />
          </div>
        )}

        {/* ── TAB 5: MANAGERS & PERMISSIONS (nova_managers) ─── */}
        {activeTab === "managers" && userRole === "master" && (
          <div className="flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif text-2xl text-emerald-400 font-medium">Managers & Granular Permissions (nova_managers)</h2>
                <p className="font-geist text-xs text-stone-400">Master Admin Exclusive: Create manager accounts and customize tab access permissions.</p>
              </div>
              <button
                onClick={() => openManagerModal()}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-400 text-stone-950 font-mono text-xs font-bold uppercase tracking-widest cursor-pointer shadow-lg"
              >
                <UserPlus className="w-4 h-4" />
                <span>CREATE MANAGER</span>
              </button>
            </div>

            {managersData.length === 0 ? (
              <div className="liquid-glass rounded-3xl p-12 text-center text-white/40 font-mono text-xs uppercase">
                No managers created yet. Click "CREATE MANAGER" to add manager accounts.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {managersData.map((mgr: any) => {
                  let perms = DEFAULT_MANAGER_PERMISSIONS;
                  try {
                    perms = typeof mgr.permissions === "string" ? JSON.parse(mgr.permissions) : mgr.permissions;
                  } catch (e) {}

                  return (
                    <div key={mgr.id} className="liquid-glass rounded-3xl p-6 border border-emerald-500/20 bg-emerald-950/10 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest">@{mgr.username}</span>
                          <span className="font-mono text-[10px] uppercase font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            {mgr.role}
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl text-white font-medium">{mgr.name}</h3>

                        {/* Permissions Grid Summary */}
                        <div className="mt-4 p-3.5 rounded-xl bg-black/50 border border-white/10 flex flex-col gap-2 font-mono text-xs">
                          <span className="text-stone-400 uppercase text-[10px] tracking-widest border-b border-white/10 pb-1.5">
                            GRANULAR PERMISSIONS
                          </span>
                          <div className="grid grid-cols-2 gap-2 text-[11px]">
                            <div className="flex justify-between">
                              <span className="text-stone-400">Analytics:</span>
                              <span className={perms.tabs?.analytics?.view ? "text-emerald-400" : "text-rose-400"}>
                                {perms.tabs?.analytics?.view ? "View" : "None"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-400">Contacts:</span>
                              <span className="text-white">
                                {perms.tabs?.contacts?.view ? (perms.tabs?.contacts?.edit ? (perms.tabs?.contacts?.delete ? "Full" : "View+Edit") : "View Only") : "None"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-400">Team DB:</span>
                              <span className="text-white">
                                {perms.tabs?.team?.view ? (perms.tabs?.team?.edit ? (perms.tabs?.team?.delete ? "Full" : "View+Edit") : "View Only") : "None"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-stone-400">Events DB:</span>
                              <span className="text-white">
                                {perms.tabs?.events?.view ? (perms.tabs?.events?.edit ? (perms.tabs?.events?.delete ? "Full" : "View+Edit") : "View Only") : "None"}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-white/10 pt-3">
                        <span className="font-mono text-[10px] text-stone-400">Created: {new Date(mgr.created_at).toLocaleDateString()}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openManagerModal(mgr)}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                            title="Edit Permissions & Password"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteManager(mgr.id)}
                            className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 cursor-pointer"
                            title="Delete Manager"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

      </div>

      {/* ── Sleek & 100% Mobile Responsive MEMBER MODAL ── */}
      {showMemberModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in">
          <div 
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass rounded-3xl border border-white/15 w-full max-w-lg max-h-[90vh] flex flex-col shadow-2xl overflow-hidden pointer-events-auto my-auto"
          >
            
            {/* Sticky Header */}
            <div className="px-6 py-4 sm:py-5 border-b border-white/10 flex items-center justify-between bg-[#080808]/90 backdrop-blur-md shrink-0">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                {editingMember ? "Edit Team Member" : "Add Team Member"}
              </h3>
              <button
                type="button"
                onClick={() => setShowMemberModal(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form 
              onSubmit={handleSaveMember} 
              id="member-form" 
              onWheel={(e) => e.stopPropagation()}
              className="p-6 space-y-4 font-geist overflow-y-auto flex-1 overscroll-contain touch-pan-y custom-scrollbar"
            >
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Member ID Slug *</label>
                <input
                  type="text"
                  required
                  value={memberForm.id}
                  onChange={(e) => setMemberForm({ ...memberForm, id: e.target.value })}
                  disabled={Boolean(editingMember)}
                  placeholder="e.g. alex-morgan"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-mono disabled:opacity-50"
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  value={memberForm.name}
                  onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                  placeholder="e.g. Alex Morgan"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Role Title *</label>
                <input
                  type="text"
                  required
                  value={memberForm.role}
                  onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                  placeholder="e.g. Innovation Lead"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Organization</label>
                  <select
                    value={memberForm.org}
                    onChange={(e) => {
                      const org = e.target.value as "sh" | "mtc";
                      setMemberForm({
                        ...memberForm,
                        org,
                        orgName: org === "sh" ? "KVGCE Sphere Hive" : "Microsoft Tech Club BITS Dubai"
                      });
                    }}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none cursor-pointer"
                  >
                    <option value="sh">Sphere Hive (SH)</option>
                    <option value="mtc">Microsoft Tech Club (MTC)</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Status Badge</label>
                  <select
                    value={memberForm.status}
                    onChange={(e) => setMemberForm({ ...memberForm, status: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none cursor-pointer"
                  >
                    <option value="LEAD">LEAD</option>
                    <option value="CORE">CORE</option>
                    <option value="OFFICER">OFFICER</option>
                    <option value="ACTIVE">ACTIVE</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Image Cloudinary URL</label>
                <input
                  type="text"
                  value={memberForm.image}
                  onChange={(e) => setMemberForm({ ...memberForm, image: e.target.value })}
                  placeholder="https://res.cloudinary.com/..."
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-mono text-xs"
                />
              </div>
            </form>

            {/* Sticky Action Footer */}
            <div className="px-6 py-4 border-t border-white/10 bg-[#080808]/95 backdrop-blur-md flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowMemberModal(false)}
                className="px-5 py-2.5 rounded-xl border border-white/15 text-white/70 hover:text-white font-mono text-xs cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="member-form"
                className="px-6 py-2.5 rounded-xl bg-white text-stone-950 hover:bg-stone-200 font-mono text-xs font-bold uppercase cursor-pointer transition-colors shadow-lg"
              >
                Save Member
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Sleek & 100% Mobile Responsive EVENT MODAL ── */}
      {showEventModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in">
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="liquid-glass rounded-3xl border border-white/15 w-full max-w-lg max-h-[90vh] flex flex-col shadow-2xl overflow-hidden pointer-events-auto my-auto"
          >
            
            {/* Sticky Header */}
            <div className="px-6 py-4 sm:py-5 border-b border-white/10 flex items-center justify-between bg-[#080808]/90 backdrop-blur-md shrink-0">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                {editingEvent ? "Edit Event" : "Create Event"}
              </h3>
              <button
                type="button"
                onClick={() => setShowEventModal(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form 
              onSubmit={handleSaveEvent} 
              id="event-form" 
              onWheel={(e) => e.stopPropagation()}
              className="p-6 space-y-4 font-geist overflow-y-auto flex-1 overscroll-contain touch-pan-y custom-scrollbar"
            >
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Event ID Slug *</label>
                <input
                  type="text"
                  required
                  value={eventForm.id}
                  onChange={(e) => setEventForm({ ...eventForm, id: e.target.value })}
                  disabled={Boolean(editingEvent)}
                  placeholder="e.g. hacknova-2026"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-mono disabled:opacity-50"
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Event Title *</label>
                <input
                  type="text"
                  required
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  placeholder="e.g. HACKNOVA 2.0"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 font-geist"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Track Category</label>
                  <select
                    value={eventForm.track_id}
                    onChange={(e) => setEventForm({ ...eventForm, track_id: e.target.value })}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none cursor-pointer"
                  >
                    <option value="track-a">Track A (IIT Roadshow)</option>
                    <option value="track-b">Track B (Non-IIT Roadshow)</option>
                    <option value="track-c">Track C (Online Submission)</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Lock Status</label>
                  <select
                    value={eventForm.is_locked ? "true" : "false"}
                    onChange={(e) => setEventForm({ ...eventForm, is_locked: e.target.value === "true" })}
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none cursor-pointer"
                  >
                    <option value="true">Locked (Confirmed)</option>
                    <option value="false">Open (TBA)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Event Date</label>
                  <input
                    type="text"
                    value={eventForm.event_date}
                    onChange={(e) => setEventForm({ ...eventForm, event_date: e.target.value })}
                    placeholder="e.g. August 2026"
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Location Venue</label>
                  <input
                    type="text"
                    value={eventForm.location}
                    onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                    placeholder="e.g. VTU Belagavi"
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Registration Link (URL)</label>
                  <input
                    type="text"
                    value={eventForm.registration_link}
                    onChange={(e) => setEventForm({ ...eventForm, registration_link: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none font-mono text-xs"
                  />
                </div>

                <div>
                  <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Problem Statement (PS) Link (URL)</label>
                  <input
                    type="text"
                    value={eventForm.ps_link}
                    onChange={(e) => setEventForm({ ...eventForm, ps_link: e.target.value })}
                    placeholder="https://..."
                    className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Event Description</label>
                <textarea
                  rows={3}
                  value={eventForm.description}
                  onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                  placeholder="Describe event format, qualifier prizes..."
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none resize-none font-geist"
                />
              </div>
            </form>

            {/* Sticky Action Footer */}
            <div className="px-6 py-4 border-t border-white/10 bg-[#080808]/95 backdrop-blur-md flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowEventModal(false)}
                className="px-5 py-2.5 rounded-xl border border-white/15 text-white/70 hover:text-white font-mono text-xs cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="event-form"
                className="px-6 py-2.5 rounded-xl bg-white text-stone-950 hover:bg-stone-200 font-mono text-xs font-bold uppercase cursor-pointer transition-colors shadow-lg"
              >
                Save Event
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Sleek & 100% Mobile Responsive MANAGER MODAL ── */}
      {showManagerModal && userRole === "master" && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl animate-in fade-in">
          <div 
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass rounded-3xl border border-emerald-500/30 w-full max-w-lg sm:max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden pointer-events-auto my-auto"
          >
            
            {/* Sticky Header */}
            <div className="px-6 py-4 sm:py-5 border-b border-emerald-500/20 flex items-center justify-between bg-[#080808]/90 backdrop-blur-md shrink-0">
              <h3 className="font-serif text-xl sm:text-2xl text-emerald-400 font-medium">
                {editingManager ? "Edit Manager Permissions" : "Create New Manager Account"}
              </h3>
              <button
                type="button"
                onClick={() => setShowManagerModal(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <form 
              onSubmit={handleSaveManager} 
              id="manager-form" 
              onWheel={(e) => e.stopPropagation()}
              className="p-6 space-y-4 font-geist overflow-y-auto flex-1 overscroll-contain touch-pan-y custom-scrollbar"
            >
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Username *</label>
                <input
                  type="text"
                  required
                  value={managerForm.username}
                  onChange={(e) => setManagerForm({ ...managerForm, username: e.target.value })}
                  disabled={Boolean(editingManager)}
                  placeholder="e.g. rahil_manager"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400/50 font-mono disabled:opacity-50"
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">Manager Display Name *</label>
                <input
                  type="text"
                  required
                  value={managerForm.name}
                  onChange={(e) => setManagerForm({ ...managerForm, name: e.target.value })}
                  placeholder="e.g. Mohammed Rahil (Manager)"
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400/50"
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-stone-400 block mb-1.5">
                  {editingManager ? "Reset Password (leave blank to keep current)" : "Set Account Password *"}
                </label>
                <input
                  type="password"
                  required={!editingManager}
                  value={managerForm.password}
                  onChange={(e) => setManagerForm({ ...managerForm, password: e.target.value })}
                  placeholder="Manager password..."
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400/50 font-mono"
                />
              </div>

              {/* Granular Permission Toggles Matrix */}
              <div className="flex flex-col gap-3 pt-2">
                <span className="font-mono text-xs uppercase tracking-widest text-emerald-400 font-bold">
                  Granular Tab Permissions Matrix
                </span>

                <div className="space-y-3 bg-black/60 p-4 rounded-2xl border border-white/10 text-xs font-mono">
                  
                  {/* Analytics Permission */}
                  <div className="flex justify-between items-center pb-2.5 border-b border-white/5">
                    <span className="text-white font-medium">Analytics Hub Tab</span>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={managerForm.permissions?.tabs?.analytics?.view ?? true}
                        onChange={(e) => setManagerForm({
                          ...managerForm,
                          permissions: {
                            ...managerForm.permissions,
                            tabs: {
                              ...managerForm.permissions.tabs,
                              analytics: { view: e.target.checked }
                            }
                          }
                        })}
                        className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                      />
                      <span>View</span>
                    </label>
                  </div>

                  {/* Contacts Permission */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-2.5 border-b border-white/5">
                    <span className="text-white font-medium">Contacts Tab</span>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.contacts?.view ?? true}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                contacts: { ...managerForm.permissions?.tabs?.contacts, view: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>View</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.contacts?.edit ?? true}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                contacts: { ...managerForm.permissions?.tabs?.contacts, edit: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>Edit Status</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.contacts?.delete ?? false}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                contacts: { ...managerForm.permissions?.tabs?.contacts, delete: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>Delete</span>
                      </label>
                    </div>
                  </div>

                  {/* Team Permission */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-2.5 border-b border-white/5">
                    <span className="text-white font-medium">Team Database Tab</span>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.team?.view ?? true}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                team: { ...managerForm.permissions?.tabs?.team, view: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>View</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.team?.edit ?? true}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                team: { ...managerForm.permissions?.tabs?.team, edit: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>Add/Edit</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.team?.delete ?? false}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                team: { ...managerForm.permissions?.tabs?.team, delete: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>Delete</span>
                      </label>
                    </div>
                  </div>


                  {/* Problem Statements Permission */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                    <span className="text-white font-medium">PS Reveal Control</span>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.problem_statements?.view ?? true}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                problem_statements: { ...managerForm.permissions?.tabs?.problem_statements, view: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>View</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.problem_statements?.edit ?? true}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                problem_statements: { ...managerForm.permissions?.tabs?.problem_statements, edit: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>Add/Edit</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.problem_statements?.delete ?? false}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                problem_statements: { ...managerForm.permissions?.tabs?.problem_statements, delete: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>Delete</span>
                      </label>
                    </div>
                  </div>
                  {/* Events Permission */}
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                    <span className="text-white font-medium">Events & Tracks Tab</span>
                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.events?.view ?? true}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                events: { ...managerForm.permissions?.tabs?.events, view: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>View</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.events?.edit ?? true}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                events: { ...managerForm.permissions?.tabs?.events, edit: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>Add/Edit</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={managerForm.permissions?.tabs?.events?.delete ?? false}
                          onChange={(e) => setManagerForm({
                            ...managerForm,
                            permissions: {
                              ...managerForm.permissions,
                              tabs: {
                                ...managerForm.permissions.tabs,
                                events: { ...managerForm.permissions?.tabs?.events, delete: e.target.checked }
                              }
                            }
                          })}
                          className="w-4 h-4 accent-emerald-400 rounded cursor-pointer"
                        />
                        <span>Delete</span>
                      </label>
                    </div>
                  </div>

                </div>
              </div>
            </form>

            {/* Sticky Action Footer */}
            <div className="px-6 py-4 border-t border-white/10 bg-[#080808]/95 backdrop-blur-md flex items-center justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowManagerModal(false)}
                className="px-5 py-2.5 rounded-xl border border-white/15 text-white/70 hover:text-white font-mono text-xs cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="manager-form"
                className="px-6 py-2.5 rounded-xl bg-emerald-400 text-stone-950 hover:bg-emerald-300 font-mono text-xs font-bold uppercase cursor-pointer transition-colors shadow-lg"
              >
                Save Manager
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
