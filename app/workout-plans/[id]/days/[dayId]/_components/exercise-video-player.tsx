"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { ExerciseVideo } from "../_lib/exercise-media";

interface ExerciseVideoPlayerProps {
  video: ExerciseVideo;
  title: string;
}

export function ExerciseVideoPlayer({
  video,
  title,
}: ExerciseVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (video.type === "youtube") {
    const shouldShowCover = !video.isShort && !isPlaying;

    return (
      <div
        className={cn(
          "relative mx-auto w-full overflow-hidden rounded-xl bg-muted",
          video.isShort ? "aspect-[9/16] max-h-[55svh]" : "aspect-video",
        )}
      >
        {shouldShowCover ? (
          <>
            <Image
              src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
              alt={title}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, 512px"
              className="object-cover"
            />
            <Button
              type="button"
              variant="ghost"
              aria-label={`Reproduzir vídeo de ${title}`}
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 size-full rounded-none p-0 hover:bg-scrim/20"
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                <Play className="size-6 fill-current" />
              </span>
            </Button>
          </>
        ) : (
          <iframe
            src={isPlaying ? `${video.embedUrl}&autoplay=1` : video.embedUrl}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        )}
      </div>
    );
  }

  return (
    <video
      src={video.url}
      title={title}
      autoPlay
      loop
      muted
      playsInline
      controls
      className="mx-auto max-h-[55svh] w-full rounded-xl bg-muted"
    />
  );
}
