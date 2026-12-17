export default function BookSkeletons({ label }: { label: string }) {
  return (
    <div role="status" className="mb-8 flex gap-4 overflow-hidden">
      <span className="sr-only">Loading {label}…</span>

      {Array.from({ length: 5 }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="w-[196px] shrink-0 px-3 py-8 motion-safe:animate-pulse"
        >
          {/* Book Image */}
          <div className="mb-2 h-[172px] w-[172px] rounded bg-gray-200" />

          {/* Book Title */}
          <div className="mb-2 h-6 w-5/6 rounded bg-gray-200" />

          {/* Book Author */}
          <div className="mb-2 h-5 w-2/3 rounded bg-gray-200" />

          {/* Book Subtitle */}
          <div className="mb-2 h-5 w-full rounded bg-gray-200" />

          {/* Book Duration and Rating */}
          <div className="h-5 w-1/2 rounded bg-gray-200" />
        </div>
      ))}
    </div>
  );
}
