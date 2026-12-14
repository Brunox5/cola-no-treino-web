import Image from "next/image";
import { Calendar, Zap } from "lucide-react";
import { REST_DAY_COVER_IMAGE } from "@/app/_lib/workout-cover-images";

const WEEKDAY_LABELS: Record<string, string> = {
  MONDAY: "SEGUNDA",
  TUESDAY: "TERÇA",
  WEDNESDAY: "QUARTA",
  THURSDAY: "QUINTA",
  FRIDAY: "SEXTA",
  SATURDAY: "SÁBADO",
  SUNDAY: "DOMINGO",
};

interface RestDayCardProps {
  weekDay: string;
}

export function RestDayCard({ weekDay }: RestDayCardProps) {
  return (
    <div className="relative flex h-[110px] w-full flex-col items-start justify-between overflow-hidden rounded-xl p-5">
      <Image
        src={REST_DAY_COVER_IMAGE}
        alt="Descanso"
        fill
        className="pointer-events-none object-cover"
      />
      <div className="absolute inset-0 bg-scrim/45" />
      <div className="relative flex items-center gap-1 rounded-full bg-on-image/16 px-2.5 py-1.5 backdrop-blur-sm">
        <Calendar className="size-3.5 text-on-image" />
        <span className="font-heading text-xs font-semibold uppercase text-on-image">
          {WEEKDAY_LABELS[weekDay]}
        </span>
      </div>
      <div className="relative flex items-center gap-2">
        <Zap className="size-5 text-on-image" />
        <span className="font-heading text-2xl font-semibold leading-[1.05] text-on-image">
          Descanso
        </span>
      </div>
    </div>
  );
}
