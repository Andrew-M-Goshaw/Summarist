import { Suspense } from "react";
import Link from "next/link";
import PageLayout from "../PageLayout";
import BookCover from "./BookCover";
import BookSkeletons from "./BookSkeletons";

// Book Status Type
type BookStatus = "recommended" | "suggested";

// Book Interface
interface Book {
  id: string;
  imageLink: string;
  title: string;
  author: string;
  subtitle: string;
}

// Reusable API Function
async function getBooks(status: BookStatus): Promise<Book[]> {
  const response = await fetch(
    `https://us-central1-summaristt.cloudfunctions.net/getBooks?status=${status}`,
  );

  if (!response.ok) {
    throw new Error(`Could not load ${status} books`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Expected a list of books");
  }

  return data;
}

// Reusable Book Row Component
async function BookRow({ status }: { status: BookStatus }) {
  let books: Book[];

  try {
    books = await getBooks(status);
  } catch {
    return (
      <p role="alert" className="mb-8 text-sm text-red-700">
        Could not load {status} books. Please refresh to try again.
      </p>
    );
  }

  // Handle Empty Results
  if (books.length === 0) {
    return <p className="mb-8">No {status} books available right now.</p>;
  }

  return (
    <div className="mb-8 flex snap-x gap-4 overflow-x-auto">
      {books.map((book) => (
        <Link
          key={book.id}
          href={`/book/${book.id}`}
          className="w-[196px] shrink-0 snap-start rounded px-3 py-8 no-underline"
        >
          {/* Book Image */}
          <BookCover
            key={book.imageLink}
            src={book.imageLink}
            title={book.title}
          />

          {/* Book Title */}
          <h3 className="mb-2 text-base font-bold text-[#032b41]">
            {book.title}
          </h3>

          {/* Book Author */}
          <p className="mb-2 text-sm font-light text-[#6b757b]">
            {book.author}
          </p>

          {/* Book Subtitle */}
          <p className="mb-2 text-sm text-[#394547]">{book.subtitle}</p>

          {/* Book Details */}
          <div className="flex items-center gap-2 text-sm font-light text-[#6b757b]">
            {/* Book Duration */}
            <span className="flex items-center gap-1">
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 6v6h5" />
              </svg>
              03:24
            </span>

            {/* Book Rating */}
            <span className="flex items-center gap-1">
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1z" />
              </svg>
              4.4
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

// Main For You Page
export default function ForYou() {
  return (
    <PageLayout>
      <div className="w-full min-w-0 py-10">
        {/* Selected Book Section */}
        <SelectedBook />

        {/* Recommended Books Section */}
        <section>
          <h2 className="mb-4 text-[22px] font-bold text-[#032b41]">
            Recommended For You
          </h2>

          <p className="mb-4 font-light text-[#394547]">
            We think you&apos;ll like these
          </p>

          <Suspense fallback={<BookSkeletons label="recommended books" />}>
            <BookRow status="recommended" />
          </Suspense>
        </section>

        {/* Suggested Books Section */}
        <section>
          <h2 className="mb-4 text-[22px] font-bold text-[#032b41]">
            Suggested Books
          </h2>

          <p className="mb-4 font-light text-[#394547]">Browse those books</p>

          <Suspense fallback={<BookSkeletons label="suggested books" />}>
            <BookRow status="suggested" />
          </Suspense>
        </section>
      </div>
    </PageLayout>
  );
}

// Selected Book Component
function SelectedBook() {
  return (
    <section>
      {/* For You Title */}
      <h1 className="text-[22px] font-bold text-[#032b41] mb-[16px]">
        Selected just for you
      </h1>

      <audio
        className="w-[300px] h-[54px]"
        src="https://firebasestorage.googleapis.com/v0/b/summaristt.appspot.com/o/books%2Faudios%2Fthe-lean-startup.mp3?alt=media&amp;token=c2f2b1d4-eaf2-4d47-8c8a-7a8fd062a47e"
      ></audio>

      <div className="flex justify-between w-full md:w-[calc((100%/3)*2)] lg:w-1/2 bg-[#fbe6d6] rounded-[4px] p-[24px] mb-[24px] gap-[24px]">
        <div className="w-full text-[#032b41] text-[14px] md:w-[40%]">
          How Constant Innovation Creates Radically Successful Businesses
        </div>

        <div className="hidden md:block w-[1px] bg-[#bac8ce]"></div>

        <div className="flex gap-[16px] w-[60%] md:w-full">
          <figure className="h-[140px] w-[140px] min-w-[140px] sm:h-[100px] sm:w-[100px] sm:min-w-[100px]">
            <img
              className="w-full h-full block"
              src="https://firebasestorage.googleapis.com/v0/b/summaristt.appspot.com/o/books%2Fimages%2Fthe-lean-startup.png?alt=media&token=087bb342-71d9-4c07-8b0d-4dd1f06a5aa2"
              alt="The Lean Startup"
            />
          </figure>

          <div className="flex w-[60%] md:w-full flex-col">
            <h1 className="font-semibold text-[#032b41] mb-[8px] text-sm md:text-lg">
              The Lean Startup
            </h1>

            <h2 className="text-[14px] md:text-[16px] text-[#394547] mb-[16px]">
              Eric Ries
            </h2>

            {/* Selected Book Duration */}
            <div className="flex items-center gap-[8px]">
              <div className="flex items-center w-[40px] min-w-[40px] h-[40px]">
                <div className="p-2 bg-black rounded-full">
                  <svg
                    stroke="currentColor"
                    fill="white"
                    strokeWidth="0"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"></path>
                  </svg>
                </div>
              </div>

              <div className="text-[14px] font-medium text-[#032b41]">
                3 mins 23 secs
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}