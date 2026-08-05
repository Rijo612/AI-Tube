"use client";
import { toast } from "sonner";
type Props = {
  prompt: string;
  videos: any[];
};

export default function SavePlaylistButton({
  prompt,
  videos,
}: Props) {
  function savePlaylist() {
    const playlists = JSON.parse(
      localStorage.getItem("playlists") || "[]"
    );

    playlists.push({
      id: Date.now(),
      prompt,
      videos,
      createdAt: new Date().toISOString(),
    });

    localStorage.setItem(
      "playlists",
      JSON.stringify(playlists)
    );

   toast.error("✅ Playlist saved!");
  }

  return (
    <button
      onClick={savePlaylist}
      className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-lg font-semibold"
    >
      💾 Save Playlist
    </button>
  );
}