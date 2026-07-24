import mysql from "mysql2/promise";
import { TEAM_MEMBERS, TeamMember } from "@/src/constants/team";

const MYSQL_HOST = process.env.MYSQL_HOST || "localhost";
const MYSQL_PORT = parseInt(process.env.MYSQL_PORT || "3306", 10);
const MYSQL_USER = process.env.MYSQL_USER || "root";
const MYSQL_PASSWORD = process.env.MYSQL_PASSWORD || "";
const MYSQL_DATABASE = process.env.MYSQL_DATABASE || "nova_db";

let pool: mysql.Pool | null = null;

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: MYSQL_HOST,
      port: MYSQL_PORT,
      user: MYSQL_USER,
      password: MYSQL_PASSWORD,
      database: MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0
    });
  }
  return pool;
}

let isInitialized = false;

export async function initDatabase() {
  if (isInitialized) return;
  try {
    const p = getPool();

    // 1. Master Admin & Manager Sessions
    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_admin_sessions (
        session_id VARCHAR(255) PRIMARY KEY,
        username VARCHAR(100) DEFAULT 'master_admin',
        role VARCHAR(50) DEFAULT 'master',
        permissions JSON,
        master_key_hash VARCHAR(255) NOT NULL,
        logged_in_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_active TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        is_active BOOLEAN DEFAULT TRUE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 2. Managers Table (Granular Tab Permissions)
    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_managers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'manager',
        permissions JSON NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 3. Analytics & Response Viewers
    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_analytics (
        id INT AUTO_INCREMENT PRIMARY KEY,
        path VARCHAR(255) NOT NULL,
        ip_hash VARCHAR(255),
        user_agent TEXT,
        referrer VARCHAR(512),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_path (path),
        INDEX idx_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 4. Contact Form Submissions
    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_contacts (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        subject VARCHAR(255) DEFAULT 'General Inquiry',
        message TEXT NOT NULL,
        status ENUM('pending', 'resolved') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 5. Dynamic Team Members
    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_team (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(255) NOT NULL,
        org ENUM('sh', 'mtc') NOT NULL,
        orgName VARCHAR(255) NOT NULL,
        memberId VARCHAR(100) NOT NULL,
        status VARCHAR(100) DEFAULT 'ACTIVE',
        securityLevel VARCHAR(100) DEFAULT 'LEVEL 3',
        tagline VARCHAR(255) DEFAULT '',
        joined VARCHAR(100) DEFAULT 'AUG 2026',
        image TEXT,
        imagePosition VARCHAR(50) DEFAULT 'center',
        sort_order INT DEFAULT 0
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // 6. Tracks & Events
    await p.query(`
      CREATE TABLE IF NOT EXISTS nova_events (
        id VARCHAR(255) PRIMARY KEY,
        track_id VARCHAR(100) NOT NULL,
        title VARCHAR(255) NOT NULL,
        event_date VARCHAR(100) DEFAULT '',
        location VARCHAR(255) DEFAULT '',
        format VARCHAR(100) DEFAULT 'Roadshow',
        is_locked BOOLEAN DEFAULT FALSE,
        description TEXT,
        registration_link TEXT,
        ps_link TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_track (track_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    // Auto-migrate columns if table already exists
    try {
      await p.query(`ALTER TABLE nova_events ADD COLUMN registration_link TEXT`);
    } catch (e) {}
    try {
      await p.query(`ALTER TABLE nova_events ADD COLUMN ps_link TEXT`);
    } catch (e) {}

    // Seed nova_team if empty
    const [teamRows]: any = await p.query(`SELECT COUNT(*) as count FROM nova_team`);
    if (teamRows && teamRows[0] && teamRows[0].count === 0) {
      for (const member of TEAM_MEMBERS) {
        await p.query(
          `INSERT INTO nova_team (id, name, role, org, orgName, memberId, status, securityLevel, tagline, joined, image, imagePosition, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            member.id,
            member.name,
            member.role,
            member.org,
            member.orgName,
            member.memberId,
            member.status,
            member.securityLevel,
            member.tagline,
            member.joined,
            member.image,
            member.imagePosition,
            member.order ?? 0
          ]
        );
      }
    }

    // Seed nova_events if empty
    const [eventRows]: any = await p.query(`SELECT COUNT(*) as count FROM nova_events`);
    if (eventRows && eventRows[0] && eventRows[0].count === 0) {
      const defaultEvents = [
        { id: "vtubelagavi", track_id: "track-a", title: "HACK[AI]THON 2.0", event_date: "August 2026", location: "VTU Belagavi", format: "AI Build Sprint", is_locked: true, description: "August Qualifier Event - Locked" },
        { id: "iittirupati", track_id: "track-a", title: "HACKNOVA", event_date: "August 2026", location: "IIT Tirupati", format: "DeepTech Hackathon", is_locked: true, description: "August Qualifier Event - Locked" },
        { id: "kvgce-sep", track_id: "track-b", title: "KVGCE Innovation Sprint", event_date: "September 2026", location: "KVGCE Campus", format: "UI/UX & Code Sprint", is_locked: false, description: "September Qualifier Event" },
        { id: "online-submission", track_id: "track-c", title: "Global Online Challenge", event_date: "August - October 2026", location: "Online (Unstop)", format: "Global Submission", is_locked: false, description: "Track C Open Submission" }
      ];
      for (const ev of defaultEvents) {
        await p.query(
          `INSERT INTO nova_events (id, track_id, title, event_date, location, format, is_locked, description)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [ev.id, ev.track_id, ev.title, ev.event_date, ev.location, ev.format, ev.is_locked, ev.description]
        );
      }
    }

    isInitialized = true;
  } catch (error) {
    console.warn("MySQL Database Initialization Notice: Database connection unavailable or connecting locally:", (error as any)?.message || error);
  }
}
