"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Book = {
  id: string;
  title: string;
  author: string;
  imageLink: string;
};

export default function BookSearch() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [error, setError] = useState("");

  const handleSearchChange = (value: string) => {
    setSearch(value);

    if (!value.trim()) {
      setBooks([]);
      setError("");
    }
  };

  useEffect(() => {
    const searchTerm = search.trim();

    if (!searchTerm) {
      return;
    }

    // Wait until the user pauses typing before requesting results.
    const timerId = setTimeout(async () => {
      try {
        setError("");

        const response = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${encodeURIComponent(
            searchTerm.trim(),
          )}`,
        );

        if (!response.ok) {
          throw new Error(`Search failed: ${response.status}`);
        }

        const data = await response.json();
        setBooks(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong.",
        );
        setBooks([]);
      }
    }, 300);

    // Cancel the previous timer if the user types again within 300 ms.
    return () => clearTimeout(timerId);
  }, [search]);

  return (
    <section className="relative w-full">
      <div className="relative w-full">
        <input
          className="h-10 w-full rounded-lg border-2 border-[#e1e7ea] bg-[#f1f6f4] px-4 pr-12 text-[#042330] outline-none"
          type="search"
          placeholder="Search for books"
          value={search}
          onChange={(event) => handleSearchChange(event.target.value)}
        />

        <div className="absolute right-2 top-0 flex h-full items-center border-l-2 border-[#e1e7ea] pl-2">
          {/* class for actual mag icon */}
          <svg
            className="w-6 h-6 text-[#03314b]"
            stroke="currentColor"
            fill="none"
            strokeWidth="0"
            viewBox="0 0 1024 1024"
            xmlns="https://www.w3.org/2000/svg"
          >
            <path
              d="M 909.6 854.5 L 649.9 594.8 C 690.2 542.7 712 479 712 412 c 0 -80.2 -31.3 -155.4 -87.9 -212.1 c -56.6 -56.7 -132 -87.9 -212.1 -87.9 s -155.5 31.3 -212.1 87.9 C 143.2 256.5 112 331.8 112 412 c 0 80.1 31.3 155.5 87.9 212.1 C 256.5 680.8 331.8 712 412 712 c 67 0 130.6 -21.8 182.7 -62 l 259.7 259.6 a 8.2 8.2 0 0 0 11.6 0 l 43.6 -43.5 a 8.2 8.2 0 0 0 0 -11.6 Z M 570.4 570.4 C 528 612.7 471.8 636 412 636 s -116 -23.3 -158.4 -65.6 C 211.3 528 188 471.8 188 412 s 23.3 -116.1 65.6 -158.4 C 296 211.3 352.2 188 412 188 s 116.1 23.2 158.4 65.6 S 636 352.2 636 412 s -23.3 116.1 -65.6 158.4 Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      {books.length > 0 && (
        <ul className="absolute left-0 top-[44px] z-[2000] max-h-[350px] w-full overflow-y-auto rounded-lg border border-[#e1e7ea] bg-white shadow-lg">
          {books.map((book) => (
            <li key={book.id}>
              <Link
                href={`/book/${book.id}`}
                onClick={() => {
                  setSearch("");
                  setBooks([]);
                }}
                className="flex gap-3 border-b p-3 hover:bg-[#f1f6f4]"
              >
                <img
                  src={book.imageLink}
                  alt={book.title}
                  className="h-16 w-12 object-cover"
                />

                <div>
                  <p className="font-semibold text-[#032b41]">{book.title}</p>
                  <p className="text-sm text-[#6b757b]">{book.author}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
