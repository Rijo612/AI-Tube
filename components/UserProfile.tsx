"use client";

import { auth } from "@/lib/firebase";
import {
  onAuthStateChanged,
  signOut,
  User,
} from "firebase/auth";
import { useEffect, useState } from "react";

export default function UserProfile() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return unsubscribe;
  }, []);

  if (!user) return null;

  return (
    <div className="flex items-center gap-3">
      <img
        src={user.photoURL || ""}
        alt={user.displayName || "User"}
        className="w-10 h-10 rounded-full"
      />

      <div>
        <p className="text-sm font-semibold">
          {user.displayName}
        </p>

        <button
          onClick={() => signOut(auth)}
          className="text-xs text-red-400 hover:text-red-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
}