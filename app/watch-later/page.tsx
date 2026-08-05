import HomeLayout from "@/components/HomeLayout";
import WatchLaterList from "../../components/WatchLaterList";

export default function WatchLaterPage() {
  return (
    <HomeLayout>
      <main className="min-h-screen bg-black text-white p-4 md:p-6">
        <WatchLaterList />
      </main>
    </HomeLayout>
  );
}