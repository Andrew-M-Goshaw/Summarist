import AudioPlayer from "@/app/component/AudioPlayer";
import PageLayout from "../../PageLayout";
export const instant = false;

export default async function Player({ params }) {
  const { id } = await params;

  const response = await fetch(
    `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
  );
  if (!response.ok) {
    throw new Error("Failed to fetch book data");
  }

  const book = await response.json();
  console.log(book);
  // const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  // const skip = (seconds) => {
  //   const audio = audioRef.current;
  //   if (!audio) return;

  //   // Keep playback position within the audio's duration.
  //   audio.currentTime = Math.max(
  //     0,
  //     Math.min(audio.duration || 0, audio.currentTime + seconds),
  //   );
  // };

  const audioUrl = book.audioLink;
  return (
    <PageLayout>
      <div className="relative w-full overflow-y-auto max-[768px]:h-[calc(100vh-260px)]">
        {/* audio book summary */}
        <div className="text-base max-w-[800px] whitespace-pre-line p-6 mx-auto">
          <h2 className="text-[24px] max-[768px]:text-[20px] text-[#032b41] mb-8 pb-4 leading-[1.5] border-b border-[#e1e7ea]">
            <b>{book.title}</b>
          </h2>
          {/* audio book summary text */}
          <p className="leading-[1.4] text-[rgb(3,43,65)] whitespace-pre-line max-[768px]:text-[14px]">
            {book.bookDescription}
          </p>
        </div>
        {/* audio wrapper */}
        <div className="fixed bottom-0 left-0 z-[9998] flex w-full items-center justify-between mt-auto bg-[rgb(4,35,48)] max-[768px]:h-[180px] max-[768px]:flex-col max-[768px]:px-6 py-4">
          <audio></audio>
          {/* audio track wrapper */}
          <div className="flex gap-3 max-[768px]:w-full max-[768px]:justify-center">
            {/* audio track image mask */}
            <figure className="flex max-[768px]:max-w-[80px]">
              {/* book image wrapper */}
              <figure className="h-12 w-12 min-w-12">
                <img
                  src={book.imageLink}
                  alt={book.title}
                  width={64}
                  height={84}
                  className="block h-full w-full object-cover"
                />
              </figure>
            </figure>
            {/* audio track details wrapper */}
            <div className="flex flex-col justify-center gap-1 text-white text-[14px]">
              {/* audio track title */}
              <div className="text-white text-[14px]">{book.title}</div>
              <div className="text-[rgb(186,200,206)] text-[14px]">
                {book.author}
              </div>
            </div>
          </div>
          <div className="flex w-1/3 max-[768px]:w-full max-[768px]:justify-center">
            {/* audio controls */}
            <div className="flex items-center justify-center gap-6">
              <button className="flex items-center justify-center cursor-pointer rounded-full">
                <svg
                  className="w-7 h-7 text-white transition duration-200"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                  // onClick={() => skip(-10)}
                >
                  <path d="M 3.11111 7.55556 C 4.66955 4.26701 8.07003 2 12 2 C 17.5228 2 22 6.47715 22 12 C 22 17.5228 17.5228 22 12 22 L 12 22 C 6.47715 22 2 17.5228 2 12 M 2 4 L 2 8 L 6 8 M 9 16 L 9 9 L 7 9.53333 M 17 12 C 17 10 16 8.5 14.5 8.5 C 13 8.5 12 10 12 12 C 12 14 13 15.5 14.5 15.5 C 16 15.5 17 14 17 12 Z M 14.5 8.5 C 16.9254 8.5 17 11 17 12 C 17 13 17 15.5 14.5 15.5 C 12 15.5 12 13 12 12 C 12 11 12.059 8.5 14.5 8.5 Z"></path>
                </svg>
              </button>

              <button className="flex items-center justify-center cursor-pointer rounded-full bg-white w-10 h-10 border-0 outline-none">
                <svg
                  className="w-7 h-7 stroke-white transition duration-200 ml-1 text-[#042330]"
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M 96 448 l 320 -192 L 96 64 v 384 Z"></path>
                </svg>
              </button>

              <button className="flex items-center justify-center cursor-pointer rounded-full">
                <svg
                  className="w-7 h-7 text-white transition duration-200"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                  // onClick={() => skip(10)}
                >
                  <path d="M 20.8889 7.55556 C 19.3304 4.26701 15.93 2 12 2 C 6.47715 2 2 6.47715 2 12 C 2 17.5228 6.47715 22 12 22 L 12 22 C 17.5228 22 22 17.5228 22 12 M 22 4 L 22 8 L 18 8 M 9 16 L 9 9 L 7 9.53333 M 17 12 C 17 10 16 8.5 14.5 8.5 C 13 8.5 12 10 12 12 C 12 14 13 15.5 14.5 15.5 C 16 15.5 17 14 17 12 Z M 14.5 8.5 C 16.9254 8.5 17 11 17 12 C 17 13 17 15.5 14.5 15.5 C 12 15.5 12 13 12 12 C 12 11 12.059 8.5 14.5 8.5 Z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
        {/* audio controls wrapper */}
        {/* audio progress wrapper */}
        <div className="w-1/3 max-[768px]:w-full max-[768px]:flex max-[768px]:justify-center">
          {/* audio time */}
          <span className="text-white text-sm">00:00</span>
          <input
            type="range"
            className="audio-progress h-1 w-full max-w-[300px] cursor-pointer appearance-none rounded-lg outline-none"
          />

          <span className="text-white text-sm">03:24</span>
          <audio>{audioUrl && <AudioPlayer src={audioUrl} />}</audio>
        </div>
      </div>
      {/* // audioRef should point to the <audio> element. */}
    </PageLayout>
  );
}
