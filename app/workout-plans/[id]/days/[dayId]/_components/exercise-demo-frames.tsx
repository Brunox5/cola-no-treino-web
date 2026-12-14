"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const FRAME_INTERVAL_IN_MS = 900;

interface ExerciseDemoFramesProps {
  frameUrls: string[];
  exerciseName: string;
}

export function ExerciseDemoFrames({
  frameUrls,
  exerciseName,
}: ExerciseDemoFramesProps) {
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const hasMultipleFrames = frameUrls.length > 1;

  useEffect(() => {
    if (!hasMultipleFrames) return;

    const intervalId = setInterval(() => {
      setActiveFrameIndex((index) => (index + 1) % frameUrls.length);
    }, FRAME_INTERVAL_IN_MS);

    return () => clearInterval(intervalId);
  }, [hasMultipleFrames, frameUrls.length]);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted">
      {frameUrls.map((frameUrl, index) => (
        <Image
          key={frameUrl}
          src={frameUrl}
          alt={`${exerciseName}: posição ${index + 1}`}
          fill
          sizes="(max-width: 640px) 100vw, 512px"
          className={`object-contain transition-opacity duration-300 ${
            index === activeFrameIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
