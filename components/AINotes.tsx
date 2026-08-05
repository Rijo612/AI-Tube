"use client";
import { addRecentActivity } from "@/lib/activity";
import { auth } from "@/lib/firebase";
import {
  saveNote,
  getNote,
} from "@/lib/firestore";
import { useEffect } from "react";
import { toast } from "sonner";

import { useState } from "react";

type Props = {
  videoId: string;
  title: string;
};

export default function AINotes({
  videoId,
  title,
}: Props) {
  const [note, setNote] = useState("");
  useEffect(() => {
  async function loadNote() {
    if (!auth.currentUser) return;

    const savedNote = await getNote(
      auth.currentUser.uid,
      videoId
    );

    setNote(savedNote);
  }

  loadNote();
}, [videoId]);

async function saveMyNote() {
  if (!auth.currentUser) {
   toast.error("Please sign in first.");
    return;
  }

  await saveNote(
    auth.currentUser.uid,
    videoId,
    note
  );
  addRecentActivity(
  `📝 Saved notes for "${title}"`
);

  toast.success("Notes saved!");
}

  return (
    <div className="mt-8 bg-zinc-900 rounded-xl p-6">
      <h2 className="text-2xl font-bold mb-4">
        📝 My Notes
      </h2>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your notes here..."
        className="w-full h-40 bg-zinc-900 border border-zinc-700 rounded-xl p-4 text-white outline-none resize-none focus:border-red-500 focus:ring-2 focus:ring-red-500 transition-all duration-300"
      />

      <button
        onClick={saveMyNote}
        className="mt-4 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg"
      >
        Save Notes
      </button>
    </div>
  );
}