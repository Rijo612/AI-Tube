import HistoryList from "../../components/HistoryList";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";


export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      

      <div className="flex">
        

        <div className="flex-1 p-6">
          <HistoryList />
        </div>
      </div>
    </main>
  );
}