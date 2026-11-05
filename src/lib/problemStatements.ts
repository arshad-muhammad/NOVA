import fs from "fs";
import path from "path";
import { getPool, initDatabase } from "./db";

export interface EvaluationCriterion {
  title: string;
  weight: string;
  description: string;
}

export interface ResourceLink {
  title: string;
  url: string;
}

export interface ProblemStatement {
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
  createdAt: string;
  updatedAt: string;
}

export interface HackathonSettings {
  isRevealed: boolean;
  revealTimestamp: string;
  allowReselection: boolean;
  announcementTitle: string;
  announcementMessage: string;
  hackathonDate: string;
}

export interface TeamSelection {
  id: string;
  teamName: string;
  leaderName: string;
  leaderContact?: string;
  membersCount?: number;
  psId: string;
  psTitle: string;
  selectedAt: string;
  updatedAt: string;
  sessionToken: string;
}

const DEFAULT_SETTINGS: HackathonSettings = {
  isRevealed: true, // Default revealed for instant readiness, can be toggled in admin panel
  revealTimestamp: "2026-11-12T09:00:00.000Z",
  allowReselection: true,
  announcementTitle: "NOVA 2026 Problem Statement Allocation Protocol",
  announcementMessage: "Problem Statements are guarded under embargo until official reveal by the Hackathon Conveners.",
  hackathonDate: "November 12-13, 2026"
};

const DEFAULT_STATEMENTS: ProblemStatement[] = [
  {
    id: "ps-nova-01",
    trackId: "track-a",
    trackName: "Track A · AI Build Sprint",
    title: "Autonomous Multi-Agent System for High-Frequency Cross-Border Trade Compliance",
    tagline: "Autonomous Agent Orchestration · Algorithmic Compliance · Real-Time Verification",
    category: "Artificial Intelligence & Autonomous Systems",
    difficulty: "Advanced",
    summary: "Architect an autonomous multi-agent mesh that ingests unstructured international trade manifests, verifies cross-border tariff and embargo compliance in real-time, and generates mathematically auditable proofs.",
    description: "Global maritime and air freight corridors process millions of customs declarations daily across fluctuating sanction registries, carbon footprint restrictions, and bilateral tariff treaties. Traditional batch-validation systems incur 14-48 hours of dock turnaround latency. Your objective is to build an autonomous agentic network that concurrently inspects customs declarations, cross-checks real-time international regulatory APIs, flags synthetic anomaly attempts, and issues cryptographically verifiable clearance assertions within sub-second execution windows.",
    objectives: [
      "Develop a decentralized or multi-agent orchestration layer where specialized agents handle tariff classification, sanction screening, and chemical/dual-use material detection.",
      "Achieve deterministic validation with verifiable audit logging and zero-hallucination compliance citations.",
      "Expose an operational command-and-control dashboard showcasing simulated high-throughput cargo manifests processing in real time."
    ],
    deliverables: [
      "Production-ready web application or agent orchestrator service with working REST/GraphQL endpoints.",
      "Live simulation terminal demonstrating live document ingestion and automated compliance verdict.",
      "Architecture brief & mathematical proof-of-correctness document (PDF / Markdown in repo)."
    ],
    constraints: [
      "Must operate with sub-500ms median classification latency per manifest item.",
      "Must implement zero-trust boundary isolation between agent tools and core policy engines.",
      "Solution must run reliably in local containers or serverless edge runtimes."
    ],
    evaluationCriteria: [
      { title: "Agentic Architecture & Autonomy", weight: "30%", description: "Robust multi-agent cooperation, error recovery, and lack of naive prompt looping." },
      { title: "Deterministic Accuracy", weight: "25%", description: "Zero false-negative sanction detection and verified citations of regulatory codes." },
      { title: "System Throughput & Performance", weight: "25%", description: "Benchmark performance under burst concurrent manifest streams." },
      { title: "UI/UX & Operational Observability", weight: "20%", description: "Clarity of real-time telemetry, agent thought traces, and dispute resolution UX." }
    ],
    resources: [
      { title: "WCO HS Harmonized Tariff Nomenclature API", url: "https://www.wcoomd.org" },
      { title: "Open Customs Declaration Sample Data Repo", url: "https://github.com/nova-hackathon/customs-data-sample" }
    ],
    isRevealed: true,
    maxTeams: 0,
    createdAt: "2026-11-05T00:00:00.000Z",
    updatedAt: "2026-11-05T00:00:00.000Z"
  },
  {
    id: "ps-nova-02",
    trackId: "track-a",
    trackName: "Track A · AI Build Sprint",
    title: "Zero-Knowledge Spatial Intelligence for Privacy-Preserving Smart City Operations",
    tagline: "ZK-Proofs · Spatial Computer Vision · Edge Neural Compute",
    category: "Edge AI & Cryptographic Privacy",
    difficulty: "Expert",
    summary: "Construct an edge computer vision pipeline that aggregates real-time pedestrian density, traffic choke points, and emergency routing metrics without transmitting or storing identifiable biometric metadata.",
    description: "Modern smart cities require granular crowd dynamics and traffic telemetry to optimize public transport dispatch, energy consumption, and emergency response times. However, transmitting raw camera streams creates severe civil privacy risks and surveillance vulnerabilities. Teams must design a privacy-preserving spatial intelligence appliance: edge models calculate localized optical-flow vectors and generate zero-knowledge spatial proofs that prove crowd metrics to municipal orchestrators without leaking raw imagery or facial vectors.",
    objectives: [
      "Implement on-device or client-side video inference extracting flow matrices and occupancy counts.",
      "Generate zero-knowledge or cryptographic aggregations verifying data integrity without raw telemetry exposure.",
      "Design an interactive emergency evacuation dispatcher that routes first-responders around simulated obstacles."
    ],
    deliverables: [
      "Edge-inference client/simulator running in browser (WebGL/WebGPU) or lightweight daemon.",
      "Municipal dispatch control console displaying real-time aggregated density heatmaps with cryptographic verification certificates.",
      "Documented privacy threat model and adversary resistance testing."
    ],
    constraints: [
      "Zero raw pixel data or biometric feature vectors may leave the edge client boundary.",
      "Cryptographic verification time on the receiving coordinator must not exceed 200ms per frame batch."
    ],
    evaluationCriteria: [
      { title: "Privacy Guarantee & Cryptographic Rigor", weight: "35%", description: "Formal verification of mathematical privacy leaks and side-channel resilience." },
      { title: "Computer Vision & Edge Efficiency", weight: "30%", description: "Inference stability, low CPU/GPU footprint, and frame throughput." },
      { title: "Municipal Operator Dashboard", weight: "20%", description: "Actionable decision-support UI for urban traffic controllers." },
      { title: "Scalability Model", weight: "15%", description: "Feasibility of scaling to 10,000+ distributed municipal sensors." }
    ],
    resources: [
      { title: "Circom / SnarkJS Zero Knowledge Circuits", url: "https://iden3.io" },
      { title: "Synthetic Urban Camera Stream Dataset", url: "https://github.com/nova-hackathon/smart-city-synth" }
    ],
    isRevealed: true,
    maxTeams: 0,
    createdAt: "2026-11-05T00:00:00.000Z",
    updatedAt: "2026-11-05T00:00:00.000Z"
  },
  {
    id: "ps-nova-03",
    trackId: "track-b",
    trackName: "Track B · Multi-College Roadshow",
    title: "Adaptive Synthetic Biology Workflow Engine: Generative Protein Folding & Assay Simulation",
    tagline: "Bio-Informatics · Deep Generative Models · Automated Lab Protocols",
    category: "Deep Tech & Synthetic Biology",
    difficulty: "Expert",
    summary: "Build an interactive computational biology workspace that predicts target binder binding affinities, identifies structural vulnerabilities, and automates robotic liquid handler assay protocol generation.",
    description: "The synthesis of novel biocatalysts and therapeutic enzymes currently suffers from fragmented software ecosystems where 3D molecular visualization, sequence-to-structure prediction, and wet-lab liquid handler protocol synthesis are separated by days of manual data wrangling. Teams will create a unified, high-performance browser interface backed by bio-inference APIs that allows bioengineers to input amino acid candidate sequences, inspect 3D structural conformations, query binding energy predictions, and export valid Opentrons/Echo robotic automation scripts in one seamless session.",
    objectives: [
      "Render interactive 3D structural models of protein-ligand complexes with 60fps WebGL/Three.js rendering.",
      "Integrate an automated protocol synthesis module translating candidate sequences into robotic liquid-handler instructions (Python/CSV protocol).",
      "Provide algorithmic scorecards comparing thermodynamic stability, solubility indices, and immunogenicity predictions."
    ],
    deliverables: [
      "Interactive 3D molecular workbench with real-time sequence mutation and affinity calculations.",
      "Robotic protocol compiler targeting standard automated laboratory platforms.",
      "Benchmark report validating accuracy against open PDB structural references."
    ],
    constraints: [
      "3D viewport must maintain smooth performance on standard laptops without requiring discrete workstation GPUs.",
      "Generated automation scripts must conform to strict volume and pipette calibration limits."
    ],
    evaluationCriteria: [
      { title: "Scientific Accuracy & Bio-Informatics Modeling", weight: "35%", description: "Soundness of bio-computational indices and structural representation." },
      { title: "Visualization & Interactive Ergonomics", weight: "30%", description: "Fluidity of 3D manipulation, intuitive residue inspection, and parameter controls." },
      { title: "Lab Automation Integration", weight: "20%", description: "Practical feasibility of generated wet-lab robotic execution files." },
      { title: "Technical Architecture", weight: "15%", description: "Clean decoupled frontend/backend pipelines." }
    ],
    resources: [
      { title: "RCSB Protein Data Bank API", url: "https://data.rcsb.org" },
      { title: "Opentrons Python Protocol API v2", url: "https://docs.opentrons.com" }
    ],
    isRevealed: true,
    maxTeams: 0,
    createdAt: "2026-11-05T00:00:00.000Z",
    updatedAt: "2026-11-05T00:00:00.000Z"
  },
  {
    id: "ps-nova-04",
    trackId: "track-b",
    trackName: "Track B · Multi-College Roadshow",
    title: "Decentralized Microgrid Energy Arbitrage & Peer-to-Peer Clearing Engine",
    tagline: "Green Energy · High-Frequency Micro-Transfers · Grid Resilience",
    category: "CleanTech & Distributed Systems",
    difficulty: "Advanced",
    summary: "Develop a fault-tolerant decentralized matching engine for rooftop solar and community battery storage nodes that balances local power grid frequency and automates spot-price energy settlement.",
    description: "Distributed renewable generation (rooftop solar, community battery packs, electric vehicle vehicle-to-grid chargers) causes destabilizing reverse power flows on legacy distribution substations during peak generation hours. Central utilities lack the millisecond dispatch agility to rebalance neighborhood-level microgrids. Participants must architect a peer-to-peer auction and clearing engine where edge smart meters negotiate instantaneous localized energy purchase orders, hedge against frequency excursions, and balance battery storage reserves autonomously.",
    objectives: [
      "Build a continuous double-auction or automated market maker algorithm optimized for microgrid electrical constraints.",
      "Simulate 50+ heterogeneous distributed energy resources (solar inverters, home batteries, EV chargers) exchanging power bundles.",
      "Provide an operator telemetery dashboard visualizing grid stability, frequency deviation buffers, and localized kilowatt-hour clearing prices."
    ],
    deliverables: [
      "Real-time clearing engine service capable of processing 1,000+ trade tickets per second.",
      "Live microgrid simulator demonstrating peak solar surges and automated localized storage absorption.",
      "Auditable ledger or transaction log demonstrating zero double-allocation of power packets."
    ],
    constraints: [
      "Must incorporate physical electrical constraints (line thermal ratings and transformer tap ratios).",
      "Simulated settlement latency must be strictly under 100ms."
    ],
    evaluationCriteria: [
      { title: "Market Clearing & Economic Soundness", weight: "30%", description: "Incentive compatibility, lack of front-running exploits, and realistic pricing." },
      { title: "Grid Physics & Constraints Integration", weight: "30%", description: "Handling of real-world microgrid voltage stability and thermal thresholds." },
      { title: "Simulation & Real-Time Visualization", weight: "25%", description: "Intuitive visualization of energy transfers, battery SOC, and financial ledgers." },
      { title: "Fault Tolerance", weight: "15%", description: "Seamless fallback during islanding or grid disconnect emergencies." }
    ],
    resources: [
      { title: "Open Energy Data Initiative (NREL)", url: "https://data.nrel.gov" },
      { title: "Synthetic Microgrid Load Profiles", url: "https://github.com/nova-hackathon/microgrid-profiles" }
    ],
    isRevealed: true,
    maxTeams: 0,
    createdAt: "2026-11-05T00:00:00.000Z",
    updatedAt: "2026-11-05T00:00:00.000Z"
  },
  {
    id: "ps-nova-05",
    trackId: "track-c",
    trackName: "Track C · Global Online Challenge",
    title: "Next-Generation Neuromorphic Interface for Real-Time Sensorimotor Prosthetic Telemetry",
    tagline: "Neural Signal Processing · Low-Latency Telemetry · Haptic Feedback",
    category: "Bio-Medical Engineering & Human-Computer Interface",
    difficulty: "Advanced",
    summary: "Engineer a real-time signal classification and calibration suite for electromyographic (EMG) sensor arrays that decodes intended hand gestures and streams bidirectional haptic telemetry to upper-limb prosthetics.",
    description: "Myoelectric upper-limb prosthetics frequently suffer from high user abandonment rates due to cognitive fatigue caused by signal drift, electrode sweat impedance variations, and the absence of intuitive sensory proprioception. Teams will develop an adaptive signal-processing and machine learning pipeline that filters noisy multi-channel surface EMG sensor streams, classifies motor intent (finger abduction, pinch grip, wrist flexion) within 50ms, and computes sensory force feedback vectors to drive sensory actuators.",
    objectives: [
      "Process raw multi-channel EMG waveforms in real-time with digital signal filtering (notch, bandpass, wavelets).",
      "Train a lightweight model capable of classifying 8 distinct sensorimotor intentions with >94% accuracy.",
      "Provide an interactive calibration HUD that guides users through a 60-second recalibration routine when electrode contact shifts."
    ],
    deliverables: [
      "Signal processing and intent classification pipeline running in real-time or streaming over WebSockets.",
      "Interactive 3D virtual prosthetic hand reflecting decoded kinematics in real time.",
      "Calibration diagnostics UI showing raw EMG channels, spectral power density, and confidence metrics."
    ],
    constraints: [
      "End-to-end signal ingestion to kinematic articulation latency must not exceed 60ms.",
      "Model footprint must be lightweight enough to execute on embedded microcontrollers or mobile clients."
    ],
    evaluationCriteria: [
      { title: "Classification Speed & Accuracy", weight: "35%", description: "Accuracy across gesture classes and latency below human perception thresholds." },
      { title: "Signal Conditioning & Drift Resilience", weight: "30%", description: "Robust handling of motion artifacts, sensor displacement, and noise bursts." },
      { title: "Virtual Prosthetic Rig & Kinematics", weight: "20%", description: "Fluidity and physical realism of the 3D response." },
      { title: "Clinical Calibration Experience", weight: "15%", description: "Accessibility and ergonomics of the patient calibration protocol." }
    ],
    resources: [
      { title: "Ninapro Open Surface EMG Prosthetics Database", url: "https://ninapro.hevs.ch" },
      { title: "WebGPU Real-Time Signal Processing Reference", url: "https://webgpu.io" }
    ],
    isRevealed: true,
    maxTeams: 0,
    createdAt: "2026-11-05T00:00:00.000Z",
    updatedAt: "2026-11-05T00:00:00.000Z"
  },
  {
    id: "ps-nova-06",
    trackId: "track-c",
    trackName: "Track C · Global Online Challenge",
    title: "Air-Gapped Autonomous Incident Forensics & Cyber Defense Sandbox",
    tagline: "Security Engineering · Automated Threat Modeling · Memory Forensics",
    category: "Cybersecurity & Autonomous Defense",
    difficulty: "Expert",
    summary: "Build an automated incident response harness that detonates suspicious execution payloads in an isolated sandbox, reconstructs the attacker's kill chain, and compiles zero-day defense playbooks without cloud connectivity.",
    description: "Critical infrastructure operators (power generation, nuclear facilities, defense aviation networks) operate inside strictly isolated air-gapped environments where cloud-based threat intelligence APIs cannot be reached. When an anomalous binary breaches perimeter defenses, incident responders must manually reconstruct memory dumps and disassembly graphs under intense pressure. Participants must design an autonomous forensic engine that executes an unknown sample in a micro-virtualized container, maps memory modifications, identifies C2 communication patterns, and outputs remediation YARA rules and MITRE ATT&CK kill-chain mapping within 3 minutes.",
    objectives: [
      "Simulate secure sandbox execution recording process spawning, registry/file system mutations, and memory injections.",
      "Construct an automated kill-chain reconstructor mapping observed telemetry to MITRE ATT&CK enterprise techniques.",
      "Auto-synthesize defense playbooks, Sigma rules, and YARA signatures for immediate perimeter deployment."
    ],
    deliverables: [
      "Local/Air-gapped incident forensics console with real-time sandbox execution playback.",
      "Automated threat intelligence report generator outputting MITRE ATT&CK matrix and IOC lists.",
      "Executable validation suite demonstrating detection of simulated polymorphic threats."
    ],
    constraints: [
      "Zero external network dependencies; all analysis and model inference must run entirely offline.",
      "Must provide foolproof container boundary containment with zero host escape vectors."
    ],
    evaluationCriteria: [
      { title: "Forensic Extraction Fidelity", weight: "35%", description: "Precision of process graph reconstruction, syscall tracing, and memory anomaly detection." },
      { title: "Kill-Chain & ATT&CK Synthesis", weight: "30%", description: "Accuracy of automated MITRE mapping and quality of auto-generated YARA signatures." },
      { title: "Security Operations Center (SOC) UX", weight: "20%", description: "Triage ergonomics, timeline investigation scrubbers, and export workflows." },
      { title: "Offline Air-Gap Resilience", weight: "15%", description: "Complete independence from cloud services and external telemetry." }
    ],
    resources: [
      { title: "MITRE ATT&CK Enterprise Matrix Documentation", url: "https://attack.mitre.org" },
      { title: "Open YARA Rule Syntax Reference", url: "https://yara.readthedocs.io" }
    ],
    isRevealed: true,
    maxTeams: 0,
    createdAt: "2026-11-05T00:00:00.000Z",
    updatedAt: "2026-11-05T00:00:00.000Z"
  }
];

const LOCAL_STORE_FILE = path.join(process.cwd(), "src", "data", "problem_statements_store.json");

interface LocalStoreData {
  settings: HackathonSettings;
  statements: ProblemStatement[];
  selections: TeamSelection[];
}

function ensureLocalStore(): LocalStoreData {
  try {
    const dir = path.dirname(LOCAL_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(LOCAL_STORE_FILE)) {
      const initial: LocalStoreData = {
        settings: DEFAULT_SETTINGS,
        statements: DEFAULT_STATEMENTS,
        selections: []
      };
      fs.writeFileSync(LOCAL_STORE_FILE, JSON.stringify(initial, null, 2), "utf-8");
      return initial;
    }
    const content = fs.readFileSync(LOCAL_STORE_FILE, "utf-8");
    const parsed = JSON.parse(content);
    return {
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      statements: Array.isArray(parsed.statements) && parsed.statements.length > 0 ? parsed.statements : DEFAULT_STATEMENTS,
      selections: Array.isArray(parsed.selections) ? parsed.selections : []
    };
  } catch (err) {
    console.error("Local store read error, returning defaults:", err);
    return {
      settings: DEFAULT_SETTINGS,
      statements: DEFAULT_STATEMENTS,
      selections: []
    };
  }
}

function writeLocalStore(data: LocalStoreData) {
  try {
    const dir = path.dirname(LOCAL_STORE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_STORE_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to write to local store:", err);
  }
}

// Ensure database tables exist if MySQL is available
let dbSchemaInitialized = false;
async function ensureDbTables() {
  if (dbSchemaInitialized) return true;
  try {
    await initDatabase();
    const p = getPool();
    
    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_ps_settings (
        setting_key VARCHAR(100) PRIMARY KEY,
        setting_val TEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_problem_statements (
        id VARCHAR(100) PRIMARY KEY,
        track_id VARCHAR(50) NOT NULL,
        track_name VARCHAR(150) NOT NULL,
        title VARCHAR(255) NOT NULL,
        tagline VARCHAR(255) DEFAULT '',
        category VARCHAR(150) NOT NULL,
        difficulty VARCHAR(50) DEFAULT 'Advanced',
        summary TEXT NOT NULL,
        description LONGTEXT NOT NULL,
        objectives JSON,
        deliverables JSON,
        constraints JSON,
        evaluation_criteria JSON,
        resources JSON,
        is_revealed BOOLEAN DEFAULT TRUE,
        max_teams INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_team_selections (
        id VARCHAR(100) PRIMARY KEY,
        team_name VARCHAR(255) NOT NULL,
        leader_name VARCHAR(255) NOT NULL,
        leader_contact VARCHAR(255) DEFAULT '',
        members_count INT DEFAULT 4,
        ps_id VARCHAR(100) NOT NULL,
        ps_title VARCHAR(255) NOT NULL,
        session_token VARCHAR(255) NOT NULL,
        selected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_ps_id (ps_id),
        INDEX idx_session (session_token),
        INDEX idx_team (team_name)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Seed default statements if table is empty
    const [rows]: any = await p.query("SELECT COUNT(*) as cnt FROM nova_problem_statements");
    if (rows && rows[0]?.cnt === 0) {
      for (const ps of DEFAULT_STATEMENTS) {
        await p.query(
          `INSERT INTO nova_problem_statements (
            id, track_id, track_name, title, tagline, category, difficulty, summary,
            description, objectives, deliverables, constraints, evaluation_criteria,
            resources, is_revealed, max_teams
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            ps.id,
            ps.trackId,
            ps.trackName,
            ps.title,
            ps.tagline,
            ps.category,
            ps.difficulty,
            ps.summary,
            ps.description,
            JSON.stringify(ps.objectives),
            JSON.stringify(ps.deliverables),
            JSON.stringify(ps.constraints),
            JSON.stringify(ps.evaluationCriteria),
            JSON.stringify(ps.resources),
            ps.isRevealed ? 1 : 0,
            ps.maxTeams || 0
          ]
        );
      }
    }

    dbSchemaInitialized = true;
    return true;
  } catch (e) {
    // MySQL not reachable or credentials missing; fallback to local file store
    return false;
  }
}

// -------------------------------------------------------------
// PUBLIC METHODS (Transparently backed by MySQL or Local Store)
// -------------------------------------------------------------

export async function getHackathonSettings(): Promise<HackathonSettings> {
  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      const [rows]: any = await p.query("SELECT setting_key, setting_val FROM nova_ps_settings");
      if (rows && rows.length > 0) {
        const settingsMap: Record<string, string> = {};
        for (const r of rows) {
          settingsMap[r.setting_key] = r.setting_val;
        }
        return {
          isRevealed: settingsMap.isRevealed !== undefined ? settingsMap.isRevealed === "true" : DEFAULT_SETTINGS.isRevealed,
          revealTimestamp: settingsMap.revealTimestamp || DEFAULT_SETTINGS.revealTimestamp,
          allowReselection: settingsMap.allowReselection !== undefined ? settingsMap.allowReselection === "true" : DEFAULT_SETTINGS.allowReselection,
          announcementTitle: settingsMap.announcementTitle || DEFAULT_SETTINGS.announcementTitle,
          announcementMessage: settingsMap.announcementMessage || DEFAULT_SETTINGS.announcementMessage,
          hackathonDate: settingsMap.hackathonDate || DEFAULT_SETTINGS.hackathonDate
        };
      }
    } catch (e) {
      // Fall through to local store
    }
  }
  const store = ensureLocalStore();
  return store.settings;
}

export async function updateHackathonSettings(updates: Partial<HackathonSettings>): Promise<HackathonSettings> {
  const current = await getHackathonSettings();
  const merged: HackathonSettings = { ...current, ...updates };

  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      for (const [k, v] of Object.entries(merged)) {
        await p.query(
          `INSERT INTO nova_ps_settings (setting_key, setting_val)
           VALUES (?, ?)
           ON DUPLICATE KEY UPDATE setting_val = ?`,
          [k, String(v), String(v)]
        );
      }
    } catch (e) {}
  }

  const store = ensureLocalStore();
  store.settings = merged;
  writeLocalStore(store);
  return merged;
}

export async function getAllProblemStatements(includeUnrevealed = false): Promise<ProblemStatement[]> {
  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      const query = includeUnrevealed
        ? "SELECT * FROM nova_problem_statements ORDER BY created_at ASC"
        : "SELECT * FROM nova_problem_statements WHERE is_revealed = 1 ORDER BY created_at ASC";
      const [rows]: any = await p.query(query);

      // Get count of teams per PS
      const [counts]: any = await p.query("SELECT ps_id, COUNT(*) as cnt FROM nova_team_selections GROUP BY ps_id");
      const countMap = new Map<string, number>();
      if (counts) {
        for (const c of counts) {
          countMap.set(c.ps_id, Number(c.cnt));
        }
      }

      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          id: r.id,
          trackId: r.track_id,
          trackName: r.track_name,
          title: r.title,
          tagline: r.tagline || "",
          category: r.category,
          difficulty: r.difficulty || "Advanced",
          summary: r.summary,
          description: r.description,
          objectives: typeof r.objectives === "string" ? JSON.parse(r.objectives) : r.objectives || [],
          deliverables: typeof r.deliverables === "string" ? JSON.parse(r.deliverables) : r.deliverables || [],
          constraints: typeof r.constraints === "string" ? JSON.parse(r.constraints) : r.constraints || [],
          evaluationCriteria: typeof r.evaluation_criteria === "string" ? JSON.parse(r.evaluation_criteria) : r.evaluation_criteria || [],
          resources: typeof r.resources === "string" ? JSON.parse(r.resources) : r.resources || [],
          isRevealed: Boolean(r.is_revealed),
          maxTeams: Number(r.max_teams || 0),
          teamsCount: countMap.get(r.id) || 0,
          createdAt: r.created_at ? new Date(r.created_at).toISOString() : new Date().toISOString(),
          updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString()
        }));
      }
    } catch (e) {}
  }

  const store = ensureLocalStore();
  const countMap = new Map<string, number>();
  for (const s of store.selections) {
    countMap.set(s.psId, (countMap.get(s.psId) || 0) + 1);
  }

  const list = includeUnrevealed ? store.statements : store.statements.filter((s) => s.isRevealed);
  return list.map((s) => ({
    ...s,
    teamsCount: countMap.get(s.id) || 0
  }));
}

export async function getProblemStatementById(id: string): Promise<ProblemStatement | null> {
  const all = await getAllProblemStatements(true);
  return all.find((ps) => ps.id === id) || null;
}

export async function saveProblemStatement(statement: Partial<ProblemStatement> & { title: string; category: string; summary: string; description: string }): Promise<ProblemStatement> {
  const id = statement.id || "ps-" + Date.now();
  const now = new Date().toISOString();

  const fullStatement: ProblemStatement = {
    id,
    trackId: statement.trackId || "track-a",
    trackName: statement.trackName || "Track A · AI Build Sprint",
    title: statement.title,
    tagline: statement.tagline || "",
    category: statement.category,
    difficulty: statement.difficulty || "Advanced",
    summary: statement.summary,
    description: statement.description,
    objectives: statement.objectives || [],
    deliverables: statement.deliverables || [],
    constraints: statement.constraints || [],
    evaluationCriteria: statement.evaluationCriteria || [],
    resources: statement.resources || [],
    isRevealed: statement.isRevealed !== undefined ? statement.isRevealed : true,
    maxTeams: statement.maxTeams || 0,
    createdAt: statement.createdAt || now,
    updatedAt: now
  };

  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      await p.query(
        `INSERT INTO nova_problem_statements (
          id, track_id, track_name, title, tagline, category, difficulty, summary,
          description, objectives, deliverables, constraints, evaluation_criteria,
          resources, is_revealed, max_teams, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          track_id = VALUES(track_id),
          track_name = VALUES(track_name),
          title = VALUES(title),
          tagline = VALUES(tagline),
          category = VALUES(category),
          difficulty = VALUES(difficulty),
          summary = VALUES(summary),
          description = VALUES(description),
          objectives = VALUES(objectives),
          deliverables = VALUES(deliverables),
          constraints = VALUES(constraints),
          evaluation_criteria = VALUES(evaluation_criteria),
          resources = VALUES(resources),
          is_revealed = VALUES(is_revealed),
          max_teams = VALUES(max_teams),
          updated_at = VALUES(updated_at)`,
        [
          fullStatement.id,
          fullStatement.trackId,
          fullStatement.trackName,
          fullStatement.title,
          fullStatement.tagline,
          fullStatement.category,
          fullStatement.difficulty,
          fullStatement.summary,
          fullStatement.description,
          JSON.stringify(fullStatement.objectives),
          JSON.stringify(fullStatement.deliverables),
          JSON.stringify(fullStatement.constraints),
          JSON.stringify(fullStatement.evaluationCriteria),
          JSON.stringify(fullStatement.resources),
          fullStatement.isRevealed ? 1 : 0,
          fullStatement.maxTeams || 0,
          new Date(now)
        ]
      );
    } catch (e) {}
  }

  const store = ensureLocalStore();
  const existingIdx = store.statements.findIndex((s) => s.id === id);
  if (existingIdx >= 0) {
    store.statements[existingIdx] = fullStatement;
  } else {
    store.statements.push(fullStatement);
  }
  writeLocalStore(store);

  return fullStatement;
}

export async function deleteProblemStatement(id: string): Promise<boolean> {
  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      await p.query("DELETE FROM nova_problem_statements WHERE id = ?", [id]);
    } catch (e) {}
  }

  const store = ensureLocalStore();
  store.statements = store.statements.filter((s) => s.id !== id);
  writeLocalStore(store);
  return true;
}

// -------------------------------------------------------------
// TEAM SELECTIONS & LOGIN PERSISTENCE
// -------------------------------------------------------------

export async function getTeamSelectionByToken(sessionToken: string): Promise<TeamSelection | null> {
  if (!sessionToken) return null;
  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      const [rows]: any = await p.query(
        "SELECT * FROM nova_team_selections WHERE session_token = ? LIMIT 1",
        [sessionToken]
      );
      if (rows && rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          teamName: r.team_name,
          leaderName: r.leader_name,
          leaderContact: r.leader_contact || "",
          membersCount: r.members_count || 4,
          psId: r.ps_id,
          psTitle: r.ps_title,
          selectedAt: r.selected_at ? new Date(r.selected_at).toISOString() : new Date().toISOString(),
          updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString(),
          sessionToken: r.session_token
        };
      }
    } catch (e) {}
  }

  const store = ensureLocalStore();
  return store.selections.find((s) => s.sessionToken === sessionToken) || null;
}

export async function getTeamSelectionByName(teamName: string, leaderName?: string): Promise<TeamSelection | null> {
  const cleanTeam = teamName.trim().toLowerCase();
  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      let query = "SELECT * FROM nova_team_selections WHERE LOWER(team_name) = ?";
      const params: any[] = [cleanTeam];
      if (leaderName && leaderName.trim()) {
        query += " AND LOWER(leader_name) = ?";
        params.push(leaderName.trim().toLowerCase());
      }
      query += " ORDER BY updated_at DESC LIMIT 1";
      const [rows]: any = await p.query(query, params);
      if (rows && rows.length > 0) {
        const r = rows[0];
        return {
          id: r.id,
          teamName: r.team_name,
          leaderName: r.leader_name,
          leaderContact: r.leader_contact || "",
          membersCount: r.members_count || 4,
          psId: r.ps_id,
          psTitle: r.ps_title,
          selectedAt: r.selected_at ? new Date(r.selected_at).toISOString() : new Date().toISOString(),
          updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString(),
          sessionToken: r.session_token
        };
      }
    } catch (e) {}
  }

  const store = ensureLocalStore();
  return (
    store.selections.find((s) => {
      const matchTeam = s.teamName.trim().toLowerCase() === cleanTeam;
      if (!leaderName || !leaderName.trim()) return matchTeam;
      return matchTeam && s.leaderName.trim().toLowerCase() === leaderName.trim().toLowerCase();
    }) || null
  );
}

export async function saveTeamSelection(params: {
  teamName: string;
  leaderName: string;
  leaderContact?: string;
  membersCount?: number;
  psId: string;
  sessionToken: string;
}): Promise<TeamSelection> {
  const now = new Date().toISOString();
  const ps = await getProblemStatementById(params.psId);
  const psTitle = ps ? ps.title : "Selected Problem Statement";

  // Check if selection already exists by sessionToken or team name
  const existing =
    (await getTeamSelectionByToken(params.sessionToken)) ||
    (await getTeamSelectionByName(params.teamName));

  const id = existing ? existing.id : "team-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);

  const record: TeamSelection = {
    id,
    teamName: params.teamName.trim(),
    leaderName: params.leaderName.trim(),
    leaderContact: params.leaderContact?.trim() || "",
    membersCount: params.membersCount || 4,
    psId: params.psId,
    psTitle,
    selectedAt: existing ? existing.selectedAt : now,
    updatedAt: now,
    sessionToken: params.sessionToken
  };

  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      await p.query(
        `INSERT INTO nova_team_selections (
          id, team_name, leader_name, leader_contact, members_count, ps_id, ps_title, session_token, selected_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE
          team_name = VALUES(team_name),
          leader_name = VALUES(leader_name),
          leader_contact = VALUES(leader_contact),
          members_count = VALUES(members_count),
          ps_id = VALUES(ps_id),
          ps_title = VALUES(ps_title),
          session_token = VALUES(session_token),
          updated_at = VALUES(updated_at)`,
        [
          record.id,
          record.teamName,
          record.leaderName,
          record.leaderContact,
          record.membersCount,
          record.psId,
          record.psTitle,
          record.sessionToken,
          new Date(record.selectedAt),
          new Date(record.updatedAt)
        ]
      );
    } catch (e) {}
  }

  const store = ensureLocalStore();
  const idx = store.selections.findIndex((s) => s.id === id || s.teamName.toLowerCase() === record.teamName.toLowerCase());
  if (idx >= 0) {
    store.selections[idx] = record;
  } else {
    store.selections.push(record);
  }
  writeLocalStore(store);

  return record;
}

export async function getAllTeamSelections(): Promise<TeamSelection[]> {
  const hasDb = await ensureDbTables();
  if (hasDb) {
    try {
      const p = getPool();
      const [rows]: any = await p.query("SELECT * FROM nova_team_selections ORDER BY updated_at DESC");
      if (rows && rows.length > 0) {
        return rows.map((r: any) => ({
          id: r.id,
          teamName: r.team_name,
          leaderName: r.leader_name,
          leaderContact: r.leader_contact || "",
          membersCount: r.members_count || 4,
          psId: r.ps_id,
          psTitle: r.ps_title,
          selectedAt: r.selected_at ? new Date(r.selected_at).toISOString() : new Date().toISOString(),
          updatedAt: r.updated_at ? new Date(r.updated_at).toISOString() : new Date().toISOString(),
          sessionToken: r.session_token
        }));
      }
    } catch (e) {}
  }

  const store = ensureLocalStore();
  return store.selections;
}
