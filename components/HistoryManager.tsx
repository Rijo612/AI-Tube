"use client";

import { useEffect } from "react";

type Props = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

export default function HistoryManager({
  id,
  title,
  thumbnail,
  channel,
}: Props) {
  useEffect(() => {
    const history = JSON.parse(
      localStorage.getItem("history") || "[]"
    );

    const filtered = history.filter(
      (video: any) => video.id !== id
    );

    filtered.unshift({
      id,
      title,
      thumbnail,
      channel,
    });

    localStorage.setItem(
      "history",
      JSON.stringify(filtered.slice(0, 50))
    );
  }, [id, title, thumbnail, channel]);

  return null;
}