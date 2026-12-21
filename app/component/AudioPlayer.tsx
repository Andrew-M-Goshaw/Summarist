// components/AudioPlayer.tsx — Client Component
"use client";

import { useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import { MdReplay10, MdForward10 } from "react-icons/md";

export default function AudioPlayer({ audioUrl }: { audioUrl: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(console.error);
    } else {
      audio.pause();
    }
  }

  function skip(seconds: number) {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;

    audio.currentTime = Math.max(
      0,
      Math.min(audio.currentTime + seconds, audio.duration),
    );
  }

  function formatTime(time: number) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  return (
    <div className="flex w-2/3 items-center gap-6 max-md:w-full max-md:flex-col">
      <audio
        ref={audioRef}
        src={audioUrl}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onLoadedMetadata={(e) =>
          setDuration(
            Number.isFinite(e.currentTarget.duration)
              ? e.currentTarget.duration
              : 0,
          )
        }
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
      />

      <div className="flex items-center gap-6 text-white">
        <button onClick={() => skip(-10)} aria-label="Back 10 seconds">
          <MdReplay10 size={28} />
        </button>

        <button onClick={togglePlay} aria-label={isPlaying ? "Pause" : "Play"}>
          {isPlaying ? <FaPause size={28} /> : <FaPlay size={28} />}
        </button>

        <button onClick={() => skip(10)} aria-label="Forward 10 seconds">
          <MdForward10 size={28} />
        </button>
      </div>

      <div className="flex w-full items-center gap-3 text-white text-sm">
        <span>{formatTime(currentTime)}</span>

        <input
          type="range"
          aria-label="Audio progress"
          min={0}
          max={duration || 1}
          value={currentTime}
          disabled={!duration}
          className="w-full cursor-pointer accent-[#2bd97c]"
          onChange={(e) => {
            if (audioRef.current) {
              audioRef.current.currentTime = Number(e.target.value);
            }
          }}
        />

        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}
