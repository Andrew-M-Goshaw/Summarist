import Link from "next/link";
import PageLayout from "../../PageLayout";
import SaveButton from "@/app/component/SaveButton";
export const instant = false;

export default async function Book({ params }) {
  const { id } = await params;

  const response = await fetch(
    `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch book data");
  }

  const book = await response.json();

  return (
    <PageLayout>
      <div className="mx-auto max-w-[1200px] px-6">
        <audio src={book.audioLink} controls></audio>
        {/* container */}
        <div className="w-full py-10">
          {/* inner wrapper */}
          <div className="flex gap-4 max-[992px]:flex-col max-[992px]:gap-8">
            {/* inner book */}
            <div className="w-full max-[992px]:order-1">
              <h2 className="text-[32px] max-[768px]:text-[24px] text-[#032b41] mb-4 font-semibold">
                {book.title}
              </h2>
              <h2 className="text-[#032b41] mb-4 font-semibold">
                {book.author}
              </h2>
              <p className="text-[16px] max-[768px]:text-[18px] text-[#032b41] mb-4 font-light">
                {book.description}
              </p>
              {/* inner book wrapper */}
              <div className="border-y border-[#e1e7ea] py-4 mb-6">
                {/* inner book description wrapper */}
                <div className="flex flex-wrap max-w-[400px] gap-y-3">
                  {/* inner book description */}
                  <div className="flex items-center w-1/2 text-[#032b41] font-medium text-[14px]">
                    {/* inner book icon */}
                    <div className="flex h-6 w-6 mr-1">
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
                    {/* inner book overall rating */}
                    <div className="">{book.averageRating}&nbsp;</div>
                    {/* inner book total rating */}
                    <div className="">{book.totalRatings}&nbsp;ratings</div>
                  </div>
                  <div className="flex items-center w-1/2 text-[#032b41] font-medium text-[14px]">
                    {/* inner book icon */}
                    <div className="flex h-6 w-6 mr-1">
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
                        <path d="M 512 64 C 264.6 64 64 264.6 64 512 s 200.6 448 448 448 s 448 -200.6 448 -448 S 759.4 64 512 64 Z m 0 820 c -205.4 0 -372 -166.6 -372 -372 s 166.6 -372 372 -372 s 372 166.6 372 372 s -166.6 372 -372 372 Z"></path>
                        <path d="M 686.7 638.6 L 544.1 535.5 V 288 c 0 -4.4 -3.6 -8 -8 -8 H 488 c -4.4 0 -8 3.6 -8 8 v 275.4 c 0 2.6 1.2 5 3.3 6.5 l 165.4 120.6 c 3.6 2.6 8.6 1.8 11.2 -1.7 l 28.6 -39 c 2.6 -3.7 1.8 -8.7 -1.8 -11.2 Z"></path>
                      </svg>
                    </div>
                    {/* inner book duration */}
                    <div className="">03:24</div>
                  </div>
                  <div className="flex items-center w-1/2 text-[#032b41] font-medium text-[14px]">
                    {/* inner book icon */}
                    <div className="flex h-6 w-6 mr-1">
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
                        <path d="M 842 454 c 0 -4.4 -3.6 -8 -8 -8 h -60 c -4.4 0 -8 3.6 -8 8 c 0 140.3 -113.7 254 -254 254 S 258 594.3 258 454 c 0 -4.4 -3.6 -8 -8 -8 h -60 c -4.4 0 -8 3.6 -8 8 c 0 168.7 126.6 307.9 290 327.6 V 884 H 326.7 c -13.7 0 -24.7 14.3 -24.7 32 v 36 c 0 4.4 2.8 8 6.2 8 h 407.6 c 3.4 0 6.2 -3.6 6.2 -8 v -36 c 0 -17.7 -11 -32 -24.7 -32 H 548 V 782.1 c 165.3 -18 294 -158 294 -328.1 Z M 512 624 c 93.9 0 170 -75.2 170 -168 V 232 c 0 -92.8 -76.1 -168 -170 -168 s -170 75.2 -170 168 v 224 c 0 92.8 76.1 168 170 168 Z m -94 -392 c 0 -50.6 41.9 -92 94 -92 s 94 41.4 94 92 v 224 c 0 50.6 -41.9 92 -94 92 s -94 -41.4 -94 -92 V 232 Z"></path>
                      </svg>
                    </div>
                    {/* inner book type */}
                    <div className="">{book.type}</div>
                  </div>
                  <div className="flex items-center w-1/2 text-[#032b41] font-medium text-[14px]">
                    {/* inner book icon */}
                    <div className="flex h-6 w-6 mr-1">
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
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M 9.663 17 h 4.673 M 12 3 v 1 m 6.364 1.636 l -0.707 0.707 M 21 12 h -1 M 4 12 H 3 m 3.343 -5.657 l -0.707 -0.707 m 2.828 9.9 a 5 5 0 1 1 7.072 0 l -0.548 0.547 A 3.374 3.374 0 0 0 14 18.469 V 19 a 2 2 0 1 1 -4 0 v -0.531 c 0 -0.895 -0.356 -1.754 -0.988 -2.386 l -0.548 -0.547 Z"
                        ></path>
                      </svg>
                    </div>
                    {/* inner book key ideas */}
                    <div className="">{book.keyIdeas} key ideas</div>
                  </div>
                </div>
              </div>
              {/* inner book button wrapper */}
              <div className="flex gap-4 mb-6">
                {/* inner book read buttons */}

                <Link
                  key={book.id}
                  href={`/player/${book.id}`}
                  className="flex items-center justify-center w-[144px] h-12 bg-[#032b41] text-white text-base rounded cursor-pointer gap-2 transition-opacity"
                >
                  <div className="flex h-6 w-6">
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
                      <path d="M 928 161 H 699.2 c -49.1 0 -97.1 14.1 -138.4 40.7 L 512 233 l -48.8 -31.3 A 255.2 255.2 0 0 0 324.8 161 H 96 c -17.7 0 -32 14.3 -32 32 v 568 c 0 17.7 14.3 32 32 32 h 228.8 c 49.1 0 97.1 14.1 138.4 40.7 l 44.4 28.6 c 1.3 0.8 2.8 1.3 4.3 1.3 s 3 -0.4 4.3 -1.3 l 44.4 -28.6 C 602 807.1 650.1 793 699.2 793 H 928 c 17.7 0 32 -14.3 32 -32 V 193 c 0 -17.7 -14.3 -32 -32 -32 Z M 324.8 721 H 136 V 233 h 188.8 c 35.4 0 69.8 10.1 99.5 29.2 l 48.8 31.3 l 6.9 4.5 v 462 c -47.6 -25.6 -100.8 -39 -155.2 -39 Z m 563.2 0 H 699.2 c -54.4 0 -107.6 13.4 -155.2 39 V 298 l 6.9 -4.5 l 48.8 -31.3 c 29.7 -19.1 64.1 -29.2 99.5 -29.2 H 888 v 488 Z M 396.9 361 H 211.1 c -3.9 0 -7.1 3.4 -7.1 7.5 v 45 c 0 4.1 3.2 7.5 7.1 7.5 h 185.7 c 3.9 0 7.1 -3.4 7.1 -7.5 v -45 c 0.1 -4.1 -3.1 -7.5 -7 -7.5 Z m 223.1 7.5 v 45 c 0 4.1 3.2 7.5 7.1 7.5 h 185.7 c 3.9 0 7.1 -3.4 7.1 -7.5 v -45 c 0 -4.1 -3.2 -7.5 -7.1 -7.5 H 627.1 c -3.9 0 -7.1 3.4 -7.1 7.5 Z M 396.9 501 H 211.1 c -3.9 0 -7.1 3.4 -7.1 7.5 v 45 c 0 4.1 3.2 7.5 7.1 7.5 h 185.7 c 3.9 0 7.1 -3.4 7.1 -7.5 v -45 c 0.1 -4.1 -3.1 -7.5 -7 -7.5 Z m 416 0 H 627.1 c -3.9 0 -7.1 3.4 -7.1 7.5 v 45 c 0 4.1 3.2 7.5 7.1 7.5 h 185.7 c 3.9 0 7.1 -3.4 7.1 -7.5 v -45 c 0.1 -4.1 -3.1 -7.5 -7 -7.5 Z"></path>
                    </svg>
                  </div>
                  <div className="">Read</div>
                </Link>
                <button className="flex items-center justify-center w-[144px] h-12 bg-[#032b41] text-white text-base rounded cursor-pointer gap-2 transition-opacity">
                  <div className="flex h-6 w-6">
                    <svg
                      className="w-full h-full"
                      stroke="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 1024 1024"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M 842 454 c 0 -4.4 -3.6 -8 -8 -8 h -60 c -4.4 0 -8 3.6 -8 8 c 0 140.3 -113.7 254 -254 254 S 258 594.3 258 454 c 0 -4.4 -3.6 -8 -8 -8 h -60 c -4.4 0 -8 3.6 -8 8 c 0 168.7 126.6 307.9 290 327.6 V 884 H 326.7 c -13.7 0 -24.7 14.3 -24.7 32 v 36 c 0 4.4 2.8 8 6.2 8 h 407.6 c 3.4 0 6.2 -3.6 6.2 -8 v -36 c 0 -17.7 -11 -32 -24.7 -32 H 548 V 782.1 c 165.3 -18 294 -158 294 -328.1 Z M 512 624 c 93.9 0 170 -75.2 170 -168 V 232 c 0 -92.8 -76.1 -168 -170 -168 s -170 75.2 -170 168 v 224 c 0 92.8 76.1 168 170 168 Z m -94 -392 c 0 -50.6 41.9 -92 94 -92 s 94 41.4 94 92 v 224 c 0 50.6 -41.9 92 -94 92 s -94 -41.4 -94 -92 V 232 Z"></path>
                    </svg>
                  </div>
                  <div className="">Listen</div>
                </button>
              </div>
              {/* inner book bookmark */}
              <div className="flex items-center gap-2 text-[#0365f2] font-medium cursor-pointer mb-10 max-[768px]:text-[16px]">
                {/* bookmark icon */}
                <div className="flex w-5 h-5">
                  <svg
                    className="w-full h-full"
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 16 16"
                    height="1em"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M 2 2 a 2 2 0 0 1 2 -2 h 8 a 2 2 0 0 1 2 2 v 13.5 a 0.5 0.5 0 0 1 -0.777 0.416 L 8 13.101 l -5.223 2.815 A 0.5 0.5 0 0 1 2 15.5 V 2 Z m 2 -1 a 1 1 0 0 0 -1 1 v 12.566 l 4.723 -2.482 a 0.5 0.5 0 0 1 0.554 0 L 13 14.566 V 2 a 1 1 0 0 0 -1 -1 H 4 Z"></path>
                  </svg>
                </div>
                {/* bookmark button */}
                <SaveButton
                  type="button"
                  className="flex items-center gap-2 text-[#032b41] font-medium"
                >
                  {/* Bookmark icon */}
                  <span>Add title to My Library</span>
                </SaveButton>
              </div>
              {/* inner book secondary title */}
              <div className="text-[#032b41] font-semibold text-[18px] mb-4">
                What&apos;s it about?
              </div>
              {/* inner book tags wrapper */}
              <div className="flex flex-wrap gap-4 mb-4">
                {/* inner book tags */}
                <div className="bg-[#f1f6f4] px-4 h-12 flex items-center cursor-not-allowed text-[#032b41] font-medium rounded transition-colors duration-200 max-[768px]:text-[14px]">
                  {book.tags[0]}
                </div>
                <div className="bg-[#f1f6f4] px-4 h-12 flex items-center cursor-not-allowed text-[#032b41] font-medium rounded transition-colors duration-200 max-[768px]:text-[14px]">
                  {book.tags[1]}
                </div>
              </div>
              {/* inner book book description */}
              <div className="text-[#032b41] mb-4 leading-[1.5] max-[768px]:text-[14px]">
                How to Win Friends and Influence People is a self-help book
                written by Dale Carnegie and first published in 1936. The book
                provides practical advice and techniques for improving
                one&apos;s communication and social skills, with the goal of
                building better relationships and becoming more influential in
                both personal and professional settings. The book covers topics
                such as the importance of smiling, listening actively, giving
                honest and sincere appreciation, avoiding criticism, and
                becoming genuinely interested in others. It also emphasizes the
                power of empathy and understanding other people&apos;s
                perspectives. How to Win Friends and Influence People has been
                widely read and praised for its timeless and practical advice,
                and is considered a classic in the field of self-improvement.
              </div>
              <h2 className="text-[#032b41] text-[18px] mb-4 font-semibold">
                About the Author
              </h2>
              {/* inner book author description */}
              <div className="text-[#032b41] leading-[1.5] max-[768px]:text-[14px]">
                Dale Carnegie (1888-1955) was an American author, lecturer, and
                developer of self-improvement courses. He is best known for his
                book How to Win Friends and Influence People, which has sold
                over 30 million copies worldwide and is considered a classic in
                the self-help genre. Carnegie&apos;s teachings focused on
                improving interpersonal skills, communication, and leadership,
                and his courses and books were aimed at helping individuals
                become more confident, successful, and influential in both their
                personal and professional lives. He also founded the Dale
                Carnegie Training program, which is still in operation today and
                has helped millions of people around the world improve their
                communication and leadership skills.
              </div>
            </div>
            {/* inner book image wrapper */}
            <div className="max-[992px]:flex max-[992px]:justify-center">
              <figure className="h-[300px] w-[300px] min-w-[300px]">
                <img
                  className="w-full h-full block object-cover"
                  src={book.imageLink}
                  alt={book.title}
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
