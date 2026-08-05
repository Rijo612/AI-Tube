
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import SavedPlaylists from "../../components/SavedPlaylists";

export default function PlaylistsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      

      <div className="flex">
        

        <div className="flex-1 p-6">
          <h1 className="text-4xl font-bold mb-2">
            📚 Saved Playlists
          </h1>

          <p className="text-gray-400 mb-8">
            View and manage your AI-generated learning playlists.
          </p>

          <SavedPlaylists />
        </div>
      </div>
    </main>
  );
}