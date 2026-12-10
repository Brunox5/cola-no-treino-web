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
  if (video.type === "youtube") {
    return (
      <div
        className={cn(
          "relative mx-auto w-full overflow-hidden rounded-xl bg-muted",
          video.isShort ? "aspect-[9/16] max-h-[55svh]" : "aspect-video",
        )}
      >
        <iframe
          src={video.embedUrl}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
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
