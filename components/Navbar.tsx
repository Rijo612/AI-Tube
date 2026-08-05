"use client";

import { useEffect, useState } from "react";
import { Search, Bell, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

import VoiceSearch from "./VoiceSearch";
import GoogleLogin from "./GoogleLogin";
import UserProfile from "./UserProfile";
import { User, onAuthStateChanged } from "firebase/auth";

import { auth } from "@/lib/firebase";
import { updateLearningStreak } from "@/lib/streak";

type NavbarProps = {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Navbar({
  sidebarOpen,
  setSidebarOpen,
}: NavbarProps) {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // ------------------------
  // Learning Streak
  // ------------------------
    useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
  });

  return () => unsubscribe();
}, []);
  useEffect(() => {
    async function updateStreak() {
      if (!auth.currentUser) return;

      await updateLearningStreak(auth.currentUser.uid);
    }

    updateStreak();
  }, []);

  // ------------------------
  // Suggestions
  // ------------------------

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/suggestions?q=${encodeURIComponent(query)}`
        );

        const data = await res.json();

        setSuggestions(data.map((item: any) => item.title));
      } catch (err) {
        console.error(err);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query]);

  // ------------------------
  // Search
  // ------------------------

  function handleSearch() {
    if (!query.trim()) return;

    setSuggestions([]);
    setMobileSearch(false);

    router.push(`/?q=${encodeURIComponent(query)}`);
  }

  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-zinc-800 px-4 py-3">

      {/* Top Row */}

      <div className="flex items-center justify-between">

        {/* Left */}

        <div className="flex items-center gap-3">

          <button
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="p-2 rounded-full hover:bg-zinc-800"
          >
            <Menu className="text-white" size={26} />
          </button>

          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => router.push("/")}
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
              alt="AI Tube"
              className="h-6 sm:h-8"
            />

            {/* Hide text on mobile */}

            <div className="hidden sm:flex flex-col leading-tight">

              <span className="text-red-500 font-bold text-xl">
                AI Tube
              </span>

              <span className="text-xs text-gray-400">
                by Rijo Thomas
              </span>

            </div>

          </div>

        </div>

        {/* Desktop Search */}

        <div className="hidden md:flex flex-1 max-w-2xl mx-6 relative">

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && handleSearch()
            }
            placeholder="Search videos..."
            className="flex-1 bg-zinc-900 border border-zinc-700 rounded-l-full px-5 py-3 text-white outline-none focus:border-red-500"
          />

          <button
            onClick={handleSearch}
            className="bg-zinc-800 border border-zinc-700 rounded-r-full px-6 hover:bg-zinc-700"
          >
            <Search className="text-white" size={20} />
          </button>

          <div className="ml-3">
            <VoiceSearch
              onResult={(text) => {
                setQuery(text);
                router.push(`/?q=${encodeURIComponent(text)}`);
              }}
            />
          </div>

          {suggestions.length > 0 && (
            <div className="absolute top-14 left-0 w-full bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl overflow-hidden">

              {suggestions.map((item, index) => (

                <button
                  key={index}
                  onClick={() => {
                    setQuery(item);
                    setSuggestions([]);
                    router.push(
                      `/?q=${encodeURIComponent(item)}`
                    );
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-zinc-800"
                >
                  🔍 {item}
                </button>

              ))}

            </div>
          )}

        </div>

        {/* Right */}

        <div className="flex items-center gap-3">

          <button
            className="md:hidden"
            onClick={() =>
              setMobileSearch((prev) => !prev)
            }
          >
            {mobileSearch ? (
              <X className="text-white" size={22} />
            ) : (
              <Search className="text-white" size={22} />
            )}
          </button>

          <Bell
            className="text-white cursor-pointer"
            size={22}
          />

        {user ? <UserProfile /> : <GoogleLogin />}

        </div>

      </div>

      {/* Mobile Search */}

      {mobileSearch && (

        <div className="md:hidden mt-4 relative">

          <div className="flex">

            <input
              value={query}
              onChange={(e) =>
                setQuery(e.target.value)
              }
              onKeyDown={(e) =>
                e.key === "Enter" && handleSearch()
              }
              placeholder="Search videos..."
              className="flex-1 bg-zinc-900 border border-zinc-700 rounded-l-full px-4 py-3 text-white outline-none"
            />

            <button
              onClick={handleSearch}
              className="bg-zinc-800 border border-zinc-700 rounded-r-full px-5"
            >
              <Search className="text-white" size={20} />
            </button>

          </div>

          {suggestions.length > 0 && (

            <div className="absolute top-14 left-0 w-full bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl z-50">

              {suggestions.map((item, index) => (

                <button
                  key={index}
                  onClick={() => {
                    setQuery(item);
                    setSuggestions([]);
                    setMobileSearch(false);

                    router.push(
                      `/?q=${encodeURIComponent(item)}`
                    );
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-zinc-800"
                >
                  🔍 {item}
                </button>

              ))}

            </div>

          )}

        </div>

      )}

    </nav>
  );
}