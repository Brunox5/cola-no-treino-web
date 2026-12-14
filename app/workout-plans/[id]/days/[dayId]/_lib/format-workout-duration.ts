export const formatWorkoutDuration = (durationInSeconds: number) => {
  const totalMinutes = Math.max(Math.round(durationInSeconds / 60), 1);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return `${minutes} min`;

  return `${hours}h ${String(minutes).padStart(2, "0")}min`;
};
