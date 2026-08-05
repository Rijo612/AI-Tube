import { db } from "./firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export async function updateLearningStreak(
  uid: string
): Promise<void> {
  const ref = doc(db, "streaks", uid);

  const snap = await getDoc(ref);

  const today = new Date().toDateString();

  if (!snap.exists()) {
    await setDoc(ref, {
      current: 1,
      longest: 1,
      lastVisit: today,
    });

    return;
  }

  const data = snap.data();

  if (data.lastVisit === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const isYesterday =
    data.lastVisit === yesterday.toDateString();

  const current = isYesterday ? data.current + 1 : 1;

  const longest = Math.max(current, data.longest);

  await setDoc(ref, {
    current,
    longest,
    lastVisit: today,
  });
}

export async function getLearningStreak(
  uid: string
): Promise<{ current: number; longest: number }> {
  const snap = await getDoc(doc(db, "streaks", uid));

  if (!snap.exists()) {
    return {
      current: 0,
      longest: 0,
    };
  }

  const data = snap.data();

  return {
    current: data.current ?? 0,
    longest: data.longest ?? 0,
  };
}