import { ExternalLink } from "lucide-react";

import type { GetWorkoutDay200ExercisesItem } from "@/app/_lib/api/fetch-generated";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  buildYoutubeSearchUrl,
  getDemoFrameUrls,
  getExerciseVideo,
} from "../_lib/exercise-media";
import { ExerciseDemoFrames } from "./exercise-demo-frames";
import { ExerciseHowToList } from "./exercise-how-to-list";
import { ExerciseVideoPlayer } from "./exercise-video-player";

interface ExerciseHowToDialogProps {
  exercise: GetWorkoutDay200ExercisesItem;
}

export function ExerciseHowToDialog({ exercise }: ExerciseHowToDialogProps) {
  const catalogExercise = exercise.catalogExercise;
  const video = getExerciseVideo(catalogExercise?.videoUrl);
  const demoFrameUrls = getDemoFrameUrls(catalogExercise?.imageUrl);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          aria-label={`Como fazer ${exercise.name}`}
          className="h-auto shrink-0 px-1 py-1 text-sm font-semibold text-primary"
        >
          Como fazer
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto rounded-lg">
        <DialogHeader className="text-left">
          <DialogTitle className="pr-6 font-heading">
            {exercise.name}
          </DialogTitle>
          {catalogExercise?.description && (
            <DialogDescription>{catalogExercise.description}</DialogDescription>
          )}
        </DialogHeader>

        {video ? (
          <ExerciseVideoPlayer video={video} title={exercise.name} />
        ) : (
          demoFrameUrls.length > 0 && (
            <ExerciseDemoFrames
              frameUrls={demoFrameUrls}
              exerciseName={exercise.name}
            />
          )
        )}

        <ExerciseHowToList
          title="Como fazer"
          items={catalogExercise?.instructions ?? []}
          isOrdered
        />
        <ExerciseHowToList title="Dicas" items={catalogExercise?.tips ?? []} />

        {!video && (
          <Button asChild variant="outline" className="w-full">
            <a
              href={buildYoutubeSearchUrl(exercise.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink />
              Ver vídeos no YouTube
            </a>
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
