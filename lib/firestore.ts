import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

export async function saveWatchLater(uid: string, video: any) {
  await addDoc(collection(db, "watchLater"), {
    uid,
    ...video,
    createdAt: Date.now(),
  });
}

export async function getWatchLater(uid: string) {
  const q = query(
    collection(db, "watchLater"),
    where("uid", "==", uid)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    docId: doc.id,
    ...doc.data(),
  }));
}

export async function removeWatchLater(docId: string) {
  await deleteDoc(doc(db, "watchLater", docId));
}

export async function findWatchLater(
  uid: string,
  videoId: string
) {
  const q = query(
    collection(db, "watchLater"),
    where("uid", "==", uid),
    where("id", "==", videoId)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  return {
    docId: snapshot.docs[0].id,
    ...snapshot.docs[0].data(),
  };
}
import {
  setDoc,
  getDoc,
} from "firebase/firestore";

export async function saveNote(
  uid: string,
  videoId: string,
  note: string
) {
  await setDoc(
    doc(db, "notes", `${uid}_${videoId}`),
    {
      uid,
      videoId,
      note,
      updatedAt: Date.now(),
    }
  );
}

export async function getNote(
  uid: string,
  videoId: string
) {
  const snapshot = await getDoc(
    doc(db, "notes", `${uid}_${videoId}`)
  );

  if (!snapshot.exists()) return "";

  return snapshot.data().note;
}