"use client";
import { addRecentActivity } from "@/lib/activity";
import { useEffect, useState } from "react";
import Link from "next/link";
import EmptyState from "./EmptyState";
type Video = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

export default function LikedVideos() {
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    const liked = JSON.parse(
      localStorage.getItem("likedVideos") || "[]"
    );

    setVideos(liked);
  }, []);

  function removeVideo(id: string) {
  const video = videos.find((v) => v.id === id);

  const updated = videos.filter((v) => v.id !== id);

  setVideos(updated);

  localStorage.setItem(
    "likedVideos",
    JSON.stringify(updated)
  );

  if (video) {
    addRecentActivity(
      `💔 Removed like from "${video.title}"`
    );
  }
}

  if (videos.length === 0) {
    return (
      <div className="bg-zinc-900 rounded-xl p-8 text-center">
        <h2 className="text-2xl font-bold">
         <EmptyState
  emoji="❤️"
  title="No Liked Videos"
  description="Like videos and they'll appear here."
/>
        </h2>

        <p className="text-gray-400 mt-3">
          Like a video to see it here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {videos.map((video) => (
        <div
          key={video.id}
          className="bg-zinc-900 rounded-xl p-4 flex justify-between items-center"
        >
          <Link
            href={`/watch/${video.id}`}
            className="flex gap-4 flex-1"
          >
            <img
              src={video.thumbnail}
              alt={video.title}
              className="w-48 rounded-lg"
            />

            <div>
              <h2 className="font-bold text-lg">
                {video.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {video.channel}
              </p>
            </div>
          </Link>

          <button
            onClick={() => removeVideo(video.id)}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg ml-4"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}