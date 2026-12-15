const FREE_EXERCISE_DB_FRAME_PATTERN = /\/0\.jpg$/;

const YOUTUBE_SHORTS_PATTERN = /youtube\.com\/shorts\/[\w-]{11}/;

const YOUTUBE_ID_PATTERNS = [
  /youtube\.com\/shorts\/([\w-]{11})/,
  /youtube\.com\/watch\?(?:.*&)?v=([\w-]{11})/,
  /youtube\.com\/embed\/([\w-]{11})/,
  /youtu\.be\/([\w-]{11})/,
];

export type ExerciseVideo =
  | {
      type: "youtube";
      videoId: string;
      embedUrl: string;
      isShort: boolean;
    }
  | { type: "file"; url: string };

export const getExerciseVideo = (videoUrl?: string): ExerciseVideo | null => {
  if (!videoUrl) return null;

  for (const pattern of YOUTUBE_ID_PATTERNS) {
    const match = videoUrl.match(pattern);
    if (match) {
      return {
        type: "youtube",
        videoId: match[1],
        embedUrl: `https://www.youtube-nocookie.com/embed/${match[1]}?rel=0&playsinline=1&loop=1&playlist=${match[1]}`,
        isShort: YOUTUBE_SHORTS_PATTERN.test(videoUrl),
      };
    }
  }

  if (/\.(mp4|webm)(\?.*)?$/i.test(videoUrl)) {
    return { type: "file", url: videoUrl };
  }

  return null;
};

export const getDemoFrameUrls = (imageUrl?: string): string[] => {
  if (!imageUrl) return [];
  if (!FREE_EXERCISE_DB_FRAME_PATTERN.test(imageUrl)) return [imageUrl];
  return [imageUrl, imageUrl.replace(FREE_EXERCISE_DB_FRAME_PATTERN, "/1.jpg")];
};

export const buildYoutubeSearchUrl = (exerciseName: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `como fazer ${exerciseName} execução correta`,
  )}`;
