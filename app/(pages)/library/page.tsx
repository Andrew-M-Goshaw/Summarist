"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { onAuthStateChanged, User } from "firebase/auth";
import PageLayout from "../PageLayout";
import { auth, db } from "@/app/firebase/init";
import type { BookData } from "@/app/component/SaveButton";
import BookCover from "../for-you/BookCover";

export default function Library() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [savedBooks, setSavedBooks] = useState<BookData[]>([]);
  const [suggestedBooks, setSuggestedBooks] = useState<BookData[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);

      // Condition: only fetch data if the user is signed in
      if (!currentUser) {
        setSavedBooks([]);
        setSuggestedBooks([]);
        return;
      }

      try {
        const libraryRef = collection(db, "users", currentUser.uid, "library");
        const snapshot = await getDocs(libraryRef);

        const books = snapshot.docs.map((bookDoc) => ({
          id: bookDoc.id,
          ...bookDoc.data(),
        })) as BookData[];

        setSavedBooks(books);
      } catch (error) {
        console.error("Error loading library:", error);
      }
    });

    return () => unsubscribe();
  }, []);

  if (authLoading) {
    return (
      <PageLayout>
        <div className="mx-auto w-full max-w-[1070px] px-6 py-10">
          <p>Loading...</p>
        </div>
      </PageLayout>
    );
  }

  if (!user) {
    return (
      <PageLayout>
        <div className="mx-auto w-full max-w-[1070px] px-6 py-10 text-center">
          <h1 className="mb-3 text-2xl font-bold">
            Log in to see your library
          </h1>
          <p className="mb-6 text-gray-600">
            Sign in to view the books you’ve saved.
          </p>
          <Link
            href="/login"
            className="inline-block rounded bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Log in
          </Link>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="mx-auto w-full max-w-[1070px] px-6">
        <div className="w-full py-10">
          {/* Saved Books Section */}
          <h2 className="mb-4 text-[22px] font-bold text-[#032b41]">
            Saved Books
          </h2>
          <p className="mb-4 font-light text-[#394547]">
            {savedBooks.length} items
          </p>
          <div className="mb-8 flex gap-4 overflow-x-auto snap-x">
            {savedBooks.map((book) => (
              <Link
                key={book.id}
                href={`/book/${book.id}`}
                className="shrink-0 snap-start"
              >
                <BookCover src={book.imageLink} title={book.title} />
                <h3>{book.title}</h3>
                <p>{book.author}</p>
              </Link>
            ))}
          </div>

          {/* Finished / Suggested Section */}
          <h2 className="mb-4 text-[22px] font-bold text-[#032b41]">
            Finished
          </h2>
          <p className="mb-4 font-light text-[#394547]">
            {suggestedBooks.length} items
          </p>
          <div className="mb-8 flex snap-x snap-mandatory gap-4 overflow-x-auto">
            {suggestedBooks.map((book) => (
              <div key={book.id} className="shrink-0 snap-start">
                <BookCover src={book.imageLink} title={book.title} />
                <h3>{book.title}</h3>
                <p>{book.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
