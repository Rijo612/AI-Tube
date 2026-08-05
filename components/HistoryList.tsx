"use client";

import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";

type Video = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

export default function HistoryList() {
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    const history = JSON.parse(
      localStorage.getItem("history") || "[]"
    );

    setVideos(history);
  }, []);

  function clearHistory() {
    localStorage.removeItem("history");
    setVideos([]);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          📜 Watch History
        </h1>

        <button
          onClick={clearHistory}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
        >
          Clear History
        </button>
      </div>

      {videos.length === 0 ? (
        <p className="text-gray-400">
          No videos watched yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              videoId={video.id}
              title={video.title}
              channel={video.channel}
              views="Recently watched"
              thumbnail={video.thumbnail}
            />
          ))}
        </div>
      )}
    </div>
  );
}