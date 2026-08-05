
import { db } from "./firebase";
import {
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

export async function getDashboardStats(uid: string) {
  const watchLater = await getDocs(
    query(
      collection(db, "watchLater"),
      where("uid", "==", uid)
    )
  );

  const notes = await getDocs(
    query(
      collection(db, "notes"),
      where("uid", "==", uid)
    )
  );

  const playlists = await getDocs(
    query(
      collection(db, "playlists"),
      where("uid", "==", uid)
    )
  );

  return {
    watchLater: watchLater.size,
    notes: notes.size,
    playlists: playlists.size,
  };
}