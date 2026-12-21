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
          <AudioPlayer audioUrl={book.audioLink} />
        </div>
        {/* audio controls wrapper */}
        {/* audio progress wrapper */}
        <div className="w-1/3 max-[768px]:w-full max-[768px]:flex max-[768px]:justify-center">
          {/* Audio Player at the bottom */}
          <audio>{audioUrl && <AudioPlayer src={audioUrl} />}</audio>
        </div>
      </div>
      {/* // audioRef should point to the <audio> element. */}
    </PageLayout>
  );
}
