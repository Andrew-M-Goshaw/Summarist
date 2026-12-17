"use client";

import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase/init";

type SaveButtonProps = {
  bookId: string;
  title: string;
};

export default function SaveButton({ bookId, title }: SaveButtonProps) {
  const [message, setMessage] = useState("");

  async function handleSave() {
    const user = auth.currentUser;

    if (!user) {
      setMessage("Please sign in to save this book.");
      return;
    }

    try {
      await setDoc(
        doc(db, "users", user.uid, "library", bookId),
        {
          bookId,
          title,
          savedAt: new Date(),
        },
        { merge: true },
      );

      setMessage("Book saved to My Library.");
    } catch (error) {
      console.error("Could not save book:", error);
      setMessage("Could not save the book. Please try again.");
    }
  }

  return (
    <div>
      <button type="button" onClick={handleSave}>
        Add title to My Library
      </button>
      {message && <p role="status">{message}</p>}
    </div>
  );
}
