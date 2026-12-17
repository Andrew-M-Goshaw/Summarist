"use client";

import { useState } from "react";

type CoverProps = {
  src: string;
  title: string;
};

export default function BookCover({ src, title }: CoverProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  return (
    <figure className="relative mb-2 h-[172px] w-[172px] overflow-hidden rounded">
      {src && status !== "error" ? (
        <>
          {/* Image Loading Skeleton */}
          {status === "loading" && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gray-200 motion-safe:animate-pulse"
            />
          )}

          {/* Actual Book Image */}
          <img
            ref={(image) => {
              // Handle images already loaded from the cache
              if (image?.complete && status === "loading") {
                setStatus(image.naturalWidth > 0 ? "ready" : "error");
              }
            }}
            src={src}
            alt={title}
            width={172}
            height={172}
            className="relative h-full w-full object-contain"
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("error")}
          />
        </>
      ) : (
        <div className="flex h-full items-center justify-center bg-gray-100 text-sm text-gray-600">
          Cover unavailable
        </div>
      )}
    </figure>
  );
}
