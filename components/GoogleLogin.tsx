"use client";

import { toast } from "sonner";
import { auth } from "@/lib/firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

export default function GoogleLogin() {
  async function login() {
    try {
      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);

      toast.success("Login Successful!");
    } catch (error) {
      console.error(error);
      toast.error("Login failed");
    }
  }

  return (
    <button
      onClick={login}
      className="
bg-red-600
hover:bg-red-700
rounded-lg
flex
items-center
justify-center
px-2 py-1
sm:px-5 sm:py-3
text-xs
sm:text-base
transition
"
    >
      <span className="hidden sm:inline">
        Sign in with Google
      </span>

      <span className="sm:hidden">
        Login
      </span>
    </button>
  );
}