"use client";
import EmptyState from "./EmptyState";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import {
  getWatchLater,
  removeWatchLater,
} from "@/lib/firestore";
import VideoCard from "./VideoCard";

type Video = {
  docId: string;
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};
export default function WatchLaterList() {
  const [videos, setVideos] = useState<Video[]>([]);

useEffect(() => {
  async function loadVideos() {
    if (!auth.currentUser) return;

    const data = await getWatchLater(
      auth.currentUser.uid
    );

    setVideos(data as Video[]);
  }

  loadVideos();
}, []);

async function clearWatchLater() {
  for (const video of videos) {
    await removeWatchLater(video.docId);
  }

  setVideos([]);
}
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          ⏰ Watch Later
        </h1>

        <button
          onClick={clearWatchLater}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Clear All
        </button>
      </div>

      {videos.length === 0 ? (
        <EmptyState
  emoji="⏰"
  title="Watch Later is Empty"
  description="Save videos to watch them later."
/>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              videoId={video.id}
              title={video.title}
              channel={video.channel}
              views="Watch Later"
              thumbnail={video.thumbnail}
            />
          ))}
        </div>
      )}
    </div>
  );
}