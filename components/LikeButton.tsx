"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

type Props = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

export default function LikeButton({
  id,
  title,
  thumbnail,
  channel,
}: Props) {
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const likes = JSON.parse(
      localStorage.getItem("likedVideos") || "[]"
    );

    setLiked(likes.some((item: any) => item.id === id));
  }, [id]);

  function toggleLike() {
    const likes = JSON.parse(
      localStorage.getItem("likedVideos") || "[]"
    );

    if (liked) {
      const updated = likes.filter((item: any) => item.id !== id);

      localStorage.setItem(
        "likedVideos",
        JSON.stringify(updated)
      );

      setLiked(false);
    } else {
      likes.push({
        id,
        title,
        thumbnail,
        channel,
      });

      localStorage.setItem(
        "likedVideos",
        JSON.stringify(likes)
      );

      setLiked(true);
    }
  }

  return (
    <button
      onClick={toggleLike}
      className={`mt-4 px-5 py-3 rounded-lg flex items-center gap-2 ${
        liked
          ? "bg-red-600"
          : "bg-zinc-800 hover:bg-zinc-700"
      }`}
    >
      <Heart
        fill={liked ? "white" : "none"}
        size={20}
      />

      {liked ? "Liked" : "Like"}
    </button>
  );
}