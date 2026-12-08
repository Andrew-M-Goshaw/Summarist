// import Image from "next/image";
import PageLayout from "../PageLayout";
import Link from "next/link";
export const instant = false;

async function getRecommendedBooks() {
  const response = await fetch(
    "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
  );

  if (!response.ok) {
    throw new Error("Could not load the recommended books");
  }

  return response.json();
  console.log(response)
}

async function getSuggestedBooks() {
  const response = await fetch(
    "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested",
  );
  if (!response.ok) {
    throw new Error("Could not load the suggested books");
  }
  return response.json();
}
export default async function Library() {
   const item = await getRecommendedBooks();
  const suggestedBooks = await getSuggestedBooks();
  
  
  return (
    <PageLayout>
      {/* // row */}
      <div className="mx-auto w-full max-w-[1070px] px-6">
        {/* container */}
        <div className="w-full py-10">
          {/* title */}
          <h2 className="mb-4 text-[22px] font-bold text-[#032b41]">
            Saved Books
          </h2>
          {/* subtitle */}
          <p className="mb-4 font-light text-[#394547]">1 item</p>
          {/* recommended books */}
          <div className="flex gap-4 overflow-x-auto snap-x-mb-8">
            {/* recc book link */}
            <a className="relative snap-start w-full max-w-[200px] rounded-[4px] px-3 pt-8 pb-3 no-underline text-inherit">
              <audio></audio>
              <figure className="mb-2 size-[172px]">
                <img
                  className="w-full h-full block"
                  src={item.imageLink}
                  alt="Book cover"
                />
              </figure>
              {/* recc book title */}
              <h3 className="mb-2 text-base font-bold text-[#032b41]">
                Mastery
              </h3>
              {/* recc book author */}
              <p className="mb-2 text-sm font-light text-[#6b757b]">
                Robert Greene
              </p>
              {/* recc book subtitle */}
              <p className="mb-2 text-sm text-[#394547]">
                The Art of Mastering Any Skill
              </p>
              {/* book details wrapper */}
              <div className="flex gap-2">
                {/* recc book details */}
                <div className="flex items-center gap-1 text-sm font-light text-[#6b757b]">
                  {/* book details icon */}
                  <div className="flex size-4">
                    <svg
                      className="w-full h-full"
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 12 2 C 6.486 2 2 6.486 2 12 s 4.486 10 10 10 s 10 -4.486 10 -10 S 17.514 2 12 2 Z m 0 18 c -4.411 0 -8 -3.589 -8 -8 s 3.589 -8 8 -8 s 8 3.589 8 8 s -3.589 8 -8 8 Z"></path>
                      <path d="M 13 7 h -2 v 6 h 6 v -2 h -4 Z"></path>
                    </svg>
                  </div>
                  {/* recc book details text */}
                  <div className="">4:40</div>
                </div>
                <div className="flex items-center gap-1 text-sm font-light text-[#6b757b]">
                  {/* book details icon */}
                  <div className="flex size-4">
                    <svg
                      className="w-full h-full"
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 1024 1024"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 908.1 353.1 l -253.9 -36.9 L 540.7 86.1 c -3.1 -6.3 -8.2 -11.4 -14.5 -14.5 c -15.8 -7.8 -35 -1.3 -42.9 14.5 L 369.8 316.2 l -253.9 36.9 c -7 1 -13.4 4.3 -18.3 9.3 a 32.05 32.05 0 0 0 0.6 45.3 l 183.7 179.1 l -43.4 252.9 a 31.95 31.95 0 0 0 46.4 33.7 L 512 754 l 227.1 119.4 c 6.2 3.3 13.4 4.4 20.3 3.2 c 17.4 -3 29.1 -19.5 26.1 -36.9 l -43.4 -252.9 l 183.7 -179.1 c 5 -4.9 8.3 -11.3 9.3 -18.3 c 2.7 -17.5 -9.5 -33.7 -27 -36.3 Z M 664.8 561.6 l 36.1 210.3 L 512 672.7 L 323.1 772 l 36.1 -210.3 l -152.8 -149 L 417.6 382 L 512 190.7 L 606.4 382 l 211.2 30.7 l -152.8 148.9 Z"></path>
                    </svg>
                  </div>
                  {/* recc book details text */}
                  <div className="">4:30</div>
                </div>
              </div>
            </a>
          </div>
          {/* Finished title section */}
          <h2 className="mb-4 text-[22px] font-bold text-[#032b41]">
            Finished
          </h2>
          {/* Finished subtitle */}
          <p className="mb-4 font-light text-[#394547]">13 items</p>
          {/* Finished books links wrapper */}
          <div className="mb-8 flex snap-x snap-mandatory gap-4 overflow-x-auto">
            {/* finished book links */}
            <a className="relative snap-start w-full max-w-[200px] rounded-[4px] px-3 py-8 no-underline text-inherit">
              <audio></audio>
              <figure className="mb-2 size-[172px]">
                <img className="w-full h-full block" src={suggestedBooks.imageLink} alt="Book cover" />
              </figure>
              {/* finished book title */}
              <h3 className="mb-2 text-base font-bold text-[#032b41]">
                How to talk to anyone
              </h3>
              {/* finished book author */}
              <p className="mb-2 text-sm font-light text-[#6b757b]">
                Leil Lowndes
              </p>
              {/* finished book subtitle */}
              <p className="mb-2 text-sm text-[#394547]">
                How to Build Confidence and Communication Skills
              </p>
              {/* finished book details wrapper */}
              <div className="flex gap-2">
                {/* finished book details */}
                <div className="flex items-center gap-1 text-sm font-light text-[#6b757b]">
                  {/* book details icon */}
                  <div className="flex size-4">
                    <svg
                      className="w-full h-full"
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 12 2 C 6.486 2 2 6.486 2 12 s 4.486 10 10 10 s 10 -4.486 10 -10 S 17.514 2 12 2 Z m 0 18 c -4.411 0 -8 -3.589 -8 -8 s 3.589 -8 8 -8 s 8 3.589 8 8 s -3.589 8 -8 8 Z"></path>
                    </svg>
                  </div>
                  {/* finished book details text */}
                  <div className="">4:40</div>
                </div>
                {/* finished book details */}
                <div className="flex items-center gap-1 text-sm font-light text-[#6b757b]">
                  {/* book details icon */}
                  <div className="flex size-4">
                    <svg
                      className="w-full h-full"
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 1024 1024"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 908.1 353.1 l -253.9 -36.9 L 540.7 86.1 c -3.1 -6.3 -8.2 -11.4 -14.5 -14.5 c -15.8 -7.8 -35 -1.3 -42.9 14.5 L 369.8 316.2 l -253.9 36.9 c -7 1 -13.4 4.3 -18.3 9.3 a 32.05 32.05 0 0 0 0.6 45.3 l 183.7 179.1 l -43.4 252.9 a 31.95 31.95 0 0 0 46.4 33.7 L 512 754 l 227.1 119.4 c 6.2 3.3 13.4 4.4 20.3 3.2 c 17.4 -3 29.1 -19.5 26.1 -36.9 l -43.4 -252.9 l 183.7 -179.1 c 5 -4.9 8.3 -11.3 9.3 -18.3 c 2.7 -17.5 -9.5 -33.7 -27 -36.3 Z M 664.8 561.6 l 36.1 210.3 L 512 672.7 L 323.1 772 l 36.1 -210.3 l -152.8 -149 L 417.6 382 L 512 190.7 L 606.4 382 l 211.2 30.7 l -152.8 148.9 Z"></path>
                    </svg>
                  </div>
                  {/* finished book details text */}
                  <div className="">4:40</div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
