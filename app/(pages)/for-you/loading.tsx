"use client";

import { useState } from "react";

const Loading = () => {
  const [loading] = useState(false);

  return (
    <div>
      <div className="flex overflow-x-auto gap-[16px] mb-[32px] scroll-snap">
        {loading && (
          <div className="flex gap-[16px] mb-[32px] overflow-x-auto">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="w-[172px] h-[172px] shrink-0 rounded-[4px] bg-gray-200 animate-pulse"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Loading;
