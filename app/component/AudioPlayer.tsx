// components/AudioPlayer.tsx — Client Component
"use client";

import { useRef } from "react";

type AudioPlayerProps = {
  audioUrl: string;
  title: string;
};

export default function AudioPlayer({ audioUrl, title }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  function skip(seconds: number) {
    const audio = audioRef.current;
    if (!audio) return;

    const duration = Number.isFinite(audio.duration) ? audio.duration : Infinity;
    audio.currentTime = Math.max(0, Math.min(audio.currentTime + seconds, duration));
  }

  return (
    <section>
      <p>{title}</p>
      <audio ref={audioRef} src={audioUrl} />

      <button type="button" onClick={() => skip(-10)}>
        Back 10 seconds
      </button>
      <button type="button" onClick={() => skip(10)}>
        Forward 10 seconds
      </button>
    </section>
  );
}