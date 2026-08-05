"use client";
import { addRecentActivity } from "@/lib/activity";
import { auth } from "@/lib/firebase";
import {
  saveWatchLater,
  removeWatchLater,
  findWatchLater,
} from "@/lib/firestore";

import { toast } from "sonner";
import { useEffect, useState } from "react";

type Props = {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
};

export default function WatchLaterButton({
  id,
  title,
  thumbnail,
  channel,
}: Props) {
  const [saved, setSaved] = useState(false);

useEffect(() => {
  async function checkSaved() {
    if (!auth.currentUser) return;

    const video = await findWatchLater(
      auth.currentUser.uid,
      id
    );

    setSaved(!!video);
  }

  checkSaved();
}, [id]);

async function toggleWatchLater() {
  if (!auth.currentUser) {
    toast.error("Please sign in first.");
    return;
  }

  const existing = await findWatchLater(
    auth.currentUser.uid,
    id
  );

if (existing) {
  await removeWatchLater(existing.docId);

  addRecentActivity(
    `🗑️ Removed "${title}" from Watch Later`
  );

  setSaved(false);
  return;
}

await saveWatchLater(auth.currentUser.uid, {
  id,
  title,
  thumbnail,
  channel,
});

addRecentActivity(
  `⏰ Saved "${title}" to Watch Later`
);

setSaved(true);
}

  return (
    <button
      onClick={toggleWatchLater}
      className={`mt-6 px-5 py-3 rounded-lg font-semibold transition ${
        saved
          ? "bg-red-600 hover:bg-red-700"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {saved ? "✓ Saved" : "+ Watch Later"}
    </button>
  );
}