"use client";

import { useEffect, useState } from "react";

type Props = {
  videoId: string;
};

export default function VideoNotes({ videoId }: Props) {
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(`notes-${videoId}`);
    if (saved) {
      setNotes(saved);
    }
  }, [videoId]);

  function saveNotes(value: string) {
    setNotes(value);
    localStorage.setItem(`notes-${videoId}`, value);
  }

  return (
    <div className="mt-8 bg-zinc-900 rounded-xl p-5">
      <h2 className="text-2xl font-bold mb-4">
        📝 My Notes
      </h2>

      <textarea
        value={notes}
        onChange={(e) => saveNotes(e.target.value)}
        placeholder="Write your notes while watching..."
        className="w-full h-40 bg-zinc-900 border border-zinc-700 rounded-xl p-4 text-white outline-none resize-none focus:border-red-500 focus:ring-2 focus:ring-red-500 transition-all duration-300"
      />

      <p className="text-sm text-gray-400 mt-3">
        Notes are automatically saved.
      </p>
    </div>
  );
}