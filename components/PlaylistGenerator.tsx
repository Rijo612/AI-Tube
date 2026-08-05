"use client";
import { addRecentActivity } from "@/lib/activity";
import SavePlaylistButton from "./SavePlaylistButton";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
export default function PlaylistGenerator() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  // Store YouTube videos instead of strings
  const [playlist, setPlaylist] = useState<any[]>([]);

  async function generatePlaylist() {
    if (!prompt.trim()) return;

    setLoading(true);

    try {
      const response = await fetch("/api/playlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
        }),
      });

      const data = await response.json();

      // API now returns videos
     const videos = data.videos || [];

setPlaylist(videos);

if (videos.length > 0) {
  addRecentActivity(
    `📚 Created AI playlist "${prompt}"`
  );
}
    } catch (error) {
      console.error(error);
     toast.error("Unable to generate playlist.");
    }

    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Example: Learn Machine Learning in 30 days..."
        className="w-full h-40 bg-zinc-900 border border-zinc-700 rounded-xl p-4 text-white outline-none resize-none focus:border-red-500 focus:ring-2 focus:ring-red-500 transition-all duration-300"
      />

      <button
        onClick={generatePlaylist}
        disabled={loading}
       className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {loading ? "Generating..." : "Generate AI Playlist"}
      </button>

      {playlist.length > 0 && (
        <div className="bg-zinc-900 rounded-xl p-6">
          <h2 className="text-2xl font-bold mb-5">
            📚 AI Learning Playlist
          </h2>
            <SavePlaylistButton
  prompt={prompt}
  videos={playlist}
/>
          <div className="space-y-4">
            {playlist.map((video: any) => (
              <Link
                key={video.id.videoId}
                href={`/watch/${video.id.videoId}`}
              >
                <div className="flex gap-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl p-4 cursor-pointer transition">
                  <img
                    src={video.snippet.thumbnails.high.url}
                    alt={video.snippet.title}
                    className="w-48 h-28 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold text-lg">
                      {video.snippet.title}
                    </h3>

                    <p className="text-gray-400 mt-2">
                      {video.snippet.channelTitle}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                      Click to watch →
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}