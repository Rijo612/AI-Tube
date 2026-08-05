"use client";

import { auth } from "@/lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { useEffect, useState } from "react";

export default function DashboardProfile() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, setUser);
  }, []);

  if (!user) return null;

  return (
    <div className="bg-zinc-900 rounded-xl p-6 flex items-center gap-5">
      <img
        src={user.photoURL || ""}
        className="w-20 h-20 rounded-full"
        alt="profile"
      />

      <div>
        <h2 className="text-2xl font-bold">
          {user.displayName}
        </h2>

        <p className="text-gray-400">
          {user.email}
        </p>
      </div>
    </div>
  );
}