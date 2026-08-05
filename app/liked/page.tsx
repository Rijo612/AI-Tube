import LikedVideos from "../../components/LikedVideos";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";


export default function LikedPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      

      <div className="flex">
      

        <div className="flex-1 p-6">
          <h1 className="text-4xl font-bold mb-2">
            ❤️ Liked Videos
          </h1>

          <p className="text-gray-400 mb-8">
            All your liked videos are stored here.
          </p>

          <LikedVideos />
        </div>
      </div>
    </main>
  );
}