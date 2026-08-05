import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import AboutDeveloper from "@/components/AboutDeveloper";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      

      <div className="flex">
        

        <div className="flex-1 p-6">
          <AboutDeveloper />
        </div>
      </div>
    </main>
  );
}