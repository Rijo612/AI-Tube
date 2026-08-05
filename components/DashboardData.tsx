"use client";

import { auth } from "@/lib/firebase";
import { getDashboardStats } from "@/lib/dashboard";
import { useEffect, useState } from "react";
import DashboardStats from "./DashboardStats";
export default function DashboardData() {
  const [stats, setStats] = useState({
    watchLater: 0,
    notes: 0,
    playlists: 0,
  });

  useEffect(() => {
    async function load() {
      if (!auth.currentUser) return;

      const data = await getDashboardStats(
        auth.currentUser.uid
      );

      setStats(data);
    }

    load();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

      <DashboardStats
        title="Watch Later"
        value={stats.watchLater}
        icon="⏰"
      />
      
      <DashboardStats
        title="My Notes"
        value={stats.notes}
        icon="📝"
      />

      <DashboardStats
        title="Playlists"
        value={stats.playlists}
        icon="📚"
      />

    </div>
  );
}