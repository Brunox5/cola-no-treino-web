export function formatDuration(durationInSeconds: number): string {
  const totalSeconds = Math.max(Math.round(durationInSeconds), 0);

  if (totalSeconds < 60) return `${totalSeconds}s`;

  const totalMinutes = Math.floor(totalSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours === 0) return `${minutes}min`;

  return `${hours}h ${String(minutes).padStart(2, "0")}min`;
}
