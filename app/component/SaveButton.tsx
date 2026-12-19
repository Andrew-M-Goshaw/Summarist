"use client";

import { useEffect, useState } from "react";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth, db } from "../firebase/init";

export type BookData = {
  id: string;
  title: string;
  author: string;
  subTitle?: string;
  imageLink: string;
  averageRating?: number;
  audioLink?: string;
};

type SaveButtonProps = {
  book: BookData;
};

export default function SaveButton({ book }: SaveButtonProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const ref = doc(db, "users", currentUser.uid, "library", book.id);
        const snap = await getDoc(ref);
        setIsSaved(snap.exists());
      } else {
        setIsSaved(false);
      }
    });

    return () => unsubscribe();
  }, [book.id]);

  async function handleToggleSave() {
    if (!user) {
      setMessage("Please sign in to save this book.");
      return;
    }

    const ref = doc(db, "users", user.uid, "library", book.id);

    try {
      if (isSaved) {
        await deleteDoc(ref);
        setIsSaved(false);
        setMessage("Book removed from your library.");
      } else {
        await setDoc(
          ref,
          {
            id: book.id,
            title: book.title,
            author: book.author,
            subTitle: book.subTitle ?? "",
            imageLink: book.imageLink,
            // Might need other fields that the book object expects.
          },
          { merge: true },
        );

        setIsSaved(true);
        setMessage("Book saved to your library.");
      }
    } catch (error) {
      console.error("Could not update library:", error);
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleToggleSave}
        className="flex items-center gap-2 text-[#0365f2] font-medium cursor-pointer"
      >
        <span>
          {isSaved ? "Saved in My Library" : "Add title to My Library"}
        </span>
      </button>
      {message && <p role="status">{message}</p>}
    </div>
  );
}
