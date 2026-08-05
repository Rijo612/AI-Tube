"use client";

import { useEffect } from "react";
import { saveHistory } from "@/lib/history";

type Props = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

export default function HistoryTracker({
  id,
  title,
  thumbnail,
  channel,
}: Props) {
  useEffect(() => {
    saveHistory({
      id,
      title,
      thumbnail,
      channel,
    });
  }, [id, title, thumbnail, channel]);

  return null;
}