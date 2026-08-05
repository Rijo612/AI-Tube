"use client";

import { useEffect, useState } from "react";
import HomeLayout from "@/components/HomeLayout";
import DashboardProfile from "@/components/DashboardProfile";
import DashboardStats from "@/components/DashboardStats";
import { auth } from "@/lib/firebase";
import { getWatchLater } from "@/lib/firestore";

export default function DashboardPage() {
  const [likedCount, setLikedCount] = useState(0);
  const [watchLaterCount, setWatchLaterCount] = useState(0);

  useEffect(() => {
    async function loadDashboard() {
      // ❤️ Liked Videos
      const likes = JSON.parse(
        localStorage.getItem("likedVideos") || "[]"
      );
      setLikedCount(likes.length);

      // ⏰ Watch Later
      if (auth.currentUser) {
        const watchLater = await getWatchLater(auth.currentUser.uid);
        setWatchLaterCount(watchLater.length);
      }
    }

    loadDashboard();

    // Update likes automatically
    function updateLikes() {
      const likes = JSON.parse(
        localStorage.getItem("likedVideos") || "[]"
      );
      setLikedCount(likes.length);
    }

    // Update watch later automatically
    async function updateWatchLater() {
      if (!auth.currentUser) return;

      const watchLater = await getWatchLater(auth.currentUser.uid);
      setWatchLaterCount(watchLater.length);
    }

    window.addEventListener("likedVideosUpdated", updateLikes);
    window.addEventListener("watchLaterUpdated", updateWatchLater);

    return () => {
      window.removeEventListener("likedVideosUpdated", updateLikes);
      window.removeEventListener("watchLaterUpdated", updateWatchLater);
    };
  }, []);

  return (
    <HomeLayout>
      <main className="min-h-screen bg-black text-white p-4 md:p-8">
        <DashboardProfile />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

          <DashboardStats
            title="Learning Streak"
            value="7"
            icon="🔥"
          />

          <DashboardStats
            title="Liked Videos"
            value={likedCount}
            icon="❤️"
          />

          <DashboardStats
            title="Watch Later"
            value={watchLaterCount}
            icon="⏰"
          />

          <DashboardStats
            title="Playlists"
            value="5"
            icon="📚"
          />

        </div>
      </main>
    </HomeLayout>
  );
}