"use client";

// import Image from "next/image";
import { useState } from "react";
import PageLayout from "../PageLayout";
import Link from "next/link";
// export const instant = false;

async function getRecommendedBooks() {
  const response = await fetch(
    "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
  );

  if (!response.ok) {
    throw new Error("Could not load the recommended books");
  }

  return response.json();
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

function Loading({ src, alt }) {}

export default async function ForYou() {
  const items = await getRecommendedBooks();
  const suggestedBooks = await getSuggestedBooks();
  const [loading, setLoading] = useState(false);

  return (
    <PageLayout>
      <div className="py-[40px] px-0 w-full">
        {/* another empty div for some reason foryou wrapper */}
        <div className="">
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
                  alt="book"
                />
              </figure>
              <div className="flex gap-[16px] w-[60%] md:w-full">
                <h1 className="font-semibold text-[#032b41] mb-[8px] text-sm md:text-lg">
                  The Lean Startup
                </h1>
                <h2 className="text-[14px] md:text-[16px] text-[#394547] mb-[16px]">
                  Eric Ries
                </h2>
                {/* Selected book duration wrapper */}
                <div className="flex items-center gap-[8px]">
                  {/* Selected Book Icon */}
                  <div className="flex items-center w-[40px] min-w-[40px] h-[40px]">
                    <svg className="w-full h-full bg-[#000] text-[#fff] flex justify-center items-center rounded-full p-[4px] pl-[6px]">
                      <path d="m 11.596 8.697 l -6.363 3.692 c -0.54 0.313 -1.233 -0.066 -1.233 -0.697 V 4.308 c 0 -0.63 0.692 -1.01 1.233 -0.696 l 6.363 3.692 a 0.802 0.802 0 0 1 0 1.393 Z"></path>
                    </svg>
                  </div>
                  <div className="text-[14px] font-medium text-[#032b41]">
                    3 mins 23 secs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Recommended For You Section Empty Div */}
        <div className="">
          {/* For You Title */}
          <h1 className="text-[22px] font-bold text-[#032b41] mb-[16px]">
            Recommended For You
          </h1>
          <h2 className="font-light text-[#394547] mb-[16px]">
            We think you&apos;ll like these
          </h2>
          {/* For you recommended books class */}
          <div className="flex overflow-x-auto gap-[16px] mb-[32px] scroll-snap">
            {loading ? (
              // Show a placeholder while the book data is loading
              <div className="flex gap-[16px] mb-[32px] overflow-x-auto">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="w-[172px] h-[172px] shrink-0 rounded-[4px] bg-gray-200 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              // Once loaded, render your existing mapped books
              <div className="flex gap-[16px] mb-[32px] overflow-x-auto scroll-snap">
                {items.map((item) => (
                  <Link key={item.id} href={`/book/${item.id}`}>
                    <div className="relative scroll-snap-start py-[32px] px-[12px] no-underline rounded-[4px] max-w-[200px] w-full shrink-0">
                      <audio></audio>
                      {/* Book image wrapper */}
                      <figure className="mb-[8px] w-[172px] h-[172px]">
                        <img src={item.imageLink} alt={item.title} />
                      </figure>
                      {/* recc item title class */}
                      <div className="text-[16px] font-bold text-[#032b41] mb-[8px]">
                        {item.title}
                      </div>
                      {/* recc book author class */}
                      <div className="text-[14px] text-[#6b757b] font-light mb-[8px]">
                        {item.author}
                      </div>
                      {/* recc book subtitle class */}
                      <div className="text-[14px] text-[#394547] mb-[8px]">
                        {item.subtitle}
                      </div>
                      {/* recc book details wrapper */}
                      <div className="flex gap-[8px]">
                        {/* book details class */}
                        <div className="flex items-center gap-[4px] text-[14px] font-light text-[#6b757b]">
                          {/* recc book details icon */}
                          <div className="flex w-[16px] h-[16px]">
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
                          {/* book details text */}
                          <div className="">03:24</div>
                        </div>
                        {/* recc book details icon 2 */}
                        <div className="flex w-[16px] h-[16px]">
                          <svg
                            className="w-full h-full"
                            stroke="currentColor"
                            strokeWidth="0"
                            viewBox="0 0 1024 1024"
                            height="1em"
                            width="1em"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M 908.1 353.1 l -253.9 -36.9 L 540.7 86.1 c -3.1 -6.3 -8.2 -11.4 -14.5 -14.5 c -15.8 -7.8 -35 -1.3 -42.9 14.5 L 369.8 316.2 l -253.9 36.9 c -7 1 -13.4 4.3 -18.3 9.3 a 32.05 32.05 0 0 0 0.6 45.3 l 183.7 179.1 l -43.4 252.9 a 31.95 31.95 0 0 0 46.4 33.7 L 512 754 l 227.1 119.4 c 6.2 3.3 13.4 4.4 20.3 3.2 c 17.4 -3 29.1 -19.5 26.1 -36.9 l -43.4 -252.9 l 183.7 -179.1 c 5 -4.9 8.3 -11.3 9.3 -18.3 c 2.7 -17.5 -9.5 -33.7 -27 -36.3 Z M 664.8 561.6 l 36.1 210.3 L 512 672.7 L 323.1 772 l 36.1 -210.3 l -152.8 -149 L 417.6 382 L 512 190.7 L 606.4 382 l 211.2 30.7 l -152.8 148.9 Z"></path>
                          </svg>
                        </div>
                        {/* book details text */}
                        <div className="">4.4</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
          {/* Suggested For You Section Empty Div */}
          <div className="">
            {/* For You Title */}
            <h1 className="text-[22px] font-bold text-[#032b41] mb-[16px]">
              Suggested Books
            </h1>
            <h2 className="font-light text-[#394547] mb-[16px]">
              Browse those books
            </h2>
            {/* For you recommended books class */}
            <div className="flex overflow-x-auto gap-[16px] mb-[32px] scroll-snap">
              {suggestedBooks.map((item) => (
                <Link key={item.id} href={`/book/${item.id}`}>
                  {/* This is probably going to be dynamic API Info */}
                  <div className="relative scroll-snap-start py-[32px] px-[12px] no-underline rounded-[4px] max-w-[200px] w-full">
                    <audio></audio>
                    {/* Book image wrapper */}
                    <figure className="mb-[8px] w-[172px] h-[172px]">
                      <img src={item.imageLink} alt={item.title} />
                    </figure>
                    {/* recc book title class */}
                    <div className="text-[16px] font-bold text-[#032b41] mb-[8px]">
                      {item.title}
                    </div>
                    {/* recc book author class */}
                    <div className="text-[14px] text-[#6b757b] font-light mb-[8px]">
                      {item.author}
                    </div>
                    {/* recc book subtitle class */}
                    <div className="text-[14px] text-[#394547] mb-[8px]">
                      {item.subtitle}
                    </div>
                    {/* recc book details wrapper */}
                    <div className="flex gap-[8px]">
                      {/* book details class */}
                      <div className="flex items-center gap-[4px] text-[14px] font-light text-[#6b757b]">
                        {/* recc book details icon */}
                        <div className="flex w-[16px] h-[16px]">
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
                        {/* book details text */}
                        <div className="">03:24</div>
                      </div>
                      {/* recc book details icon 2 */}
                      <div className="flex w-[16px] h-[16px]">
                        <svg
                          className="w-full h-full"
                          stroke="currentColor"
                          strokeWidth="0"
                          viewBox="0 0 1024 1024"
                          height="1em"
                          width="1em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M 908.1 353.1 l -253.9 -36.9 L 540.7 86.1 c -3.1 -6.3 -8.2 -11.4 -14.5 -14.5 c -15.8 -7.8 -35 -1.3 -42.9 14.5 L 369.8 316.2 l -253.9 36.9 c -7 1 -13.4 4.3 -18.3 9.3 a 32.05 32.05 0 0 0 0.6 45.3 l 183.7 179.1 l -43.4 252.9 a 31.95 31.95 0 0 0 46.4 33.7 L 512 754 l 227.1 119.4 c 6.2 3.3 13.4 4.4 20.3 3.2 c 17.4 -3 29.1 -19.5 26.1 -36.9 l -43.4 -252.9 l 183.7 -179.1 c 5 -4.9 8.3 -11.3 9.3 -18.3 c 2.7 -17.5 -9.5 -33.7 -27 -36.3 Z M 664.8 561.6 l 36.1 210.3 L 512 672.7 L 323.1 772 l 36.1 -210.3 l -152.8 -149 L 417.6 382 L 512 190.7 L 606.4 382 l 211.2 30.7 l -152.8 148.9 Z"></path>
                        </svg>
                      </div>
                      {/* book details text */}
                      <div className="">4.4</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
