"use client";

import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";

type Props = {
  title: string;
  description: string;
};

export default function AIRecommendations({
  title,
  description,
}: Props) {
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRecommendations() {
      try {
        // Ask AI for search queries
        const ai = await fetch("/api/recommend", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            description,
          }),
        });

        const { queries } = await ai.json();

        if (!queries.length) {
          setLoading(false);
          return;
        }

        // Search YouTube using the first AI query
        const res = await fetch("/api/recommend-videos", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    query: queries[0],
  }),
});

const data = await res.json();

setVideos(data);

      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    }

    loadRecommendations();
  }, [title, description]);

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-5">
        🤖 AI Recommended Videos
      </h2>

      {loading ? (
        <p>Loading AI recommendations...</p>
      ) : (
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {videos.map((video: any) => {
    const videoId = video.id.videoId ?? video.id;

    return (
      <VideoCard
        key={videoId}
        videoId={videoId}
        title={video.snippet.title}
        channel={video.snippet.channelTitle}
        views="AI Recommendation"
        thumbnail={video.snippet.thumbnails.high.url}
      />
    );
  })}
</div>
      )}
    </div>
  );
}