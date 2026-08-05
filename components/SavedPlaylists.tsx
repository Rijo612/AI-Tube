"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type SavedPlaylist = {
  id: number;
  prompt: string;
  createdAt: string;
  videos: any[];
};

export default function SavedPlaylists() {
  const [playlists, setPlaylists] = useState<SavedPlaylist[]>([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("playlists") || "[]"
    );

    setPlaylists(saved.reverse());
  }, []);

  function deletePlaylist(id: number) {
    const updated = playlists.filter((p) => p.id !== id);

    setPlaylists(updated);

    localStorage.setItem(
      "playlists",
      JSON.stringify(updated)
    );
  }

  if (playlists.length === 0) {
    return (
      <div className="bg-zinc-900 rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold">
          📚 No Saved Playlists
        </h2>

        <p className="text-gray-400 mt-3">
          Generate an AI playlist and save it to see it here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {playlists.map((playlist) => (
        <div
          key={playlist.id}
          className="bg-zinc-900 rounded-xl p-6"
        >
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-bold">
                {playlist.prompt}
              </h2>

              <p className="text-gray-400 text-sm">
                {new Date(
                  playlist.createdAt
                ).toLocaleString()}
              </p>
            </div>

            <button
              onClick={() => deletePlaylist(playlist.id)}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Delete
            </button>
          </div>

          <div className="space-y-4">
            {playlist.videos.map((video: any) => (
              <Link
                key={video.id.videoId}
                href={`/watch/${video.id.videoId}`}
              >
                <div className="flex gap-4 bg-zinc-800 hover:bg-zinc-700 rounded-xl p-4 cursor-pointer transition">
                  <img
                    src={video.snippet.thumbnails.high.url}
                    alt={video.snippet.title}
                    className="w-44 h-24 object-cover rounded-lg"
                  />

                  <div>
                    <h3 className="font-semibold">
                      {video.snippet.title}
                    </h3>

                    <p className="text-gray-400 mt-2">
                      {video.snippet.channelTitle}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}