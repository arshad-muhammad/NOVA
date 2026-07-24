import type { Metadata } from "next";
import AdminClient from "./AdminClient";

export const metadata: Metadata = {
  title: "Master Admin Panel | NOVA 2026",
  description: "NOVA 2026 Master Admin Control Panel. Analytics tracking, contact response management, team database CRUD, and event management.",
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminPage() {
  return <AdminClient />;
}
