"use client";

import dynamic from "next/dynamic";
import { Status } from "@/types/enums";
import type { Comment } from "@/types/comment";
import type { ReportLocation } from "@/types/report";
import { originLabel, timeAgo } from "@/lib/report";

const Map = dynamic(() => import("@/components/Map"), { ssr: false });

interface LastSeenCardProps {
  status: Status;
  spotted: string;
  zone: string;
  createdat: string;
  location: ReportLocation | null;
  lastSighting?: Comment;
  label: string;
}

export const LastSeenCard = ({
  status,
  spotted,
  zone,
  createdat,
  location,
  lastSighting,
  label,
}: LastSeenCardProps) => {
  const fromSighting = !!lastSighting?.place;
  const title = fromSighting ? "Visto por última vez" : originLabel(status);
  const place = fromSighting
    ? lastSighting.place
    : [spotted, zone].filter((part) => part?.trim()).join(", ");
  const when = fromSighting
    ? `${capitalizeFirst(timeAgo(lastSighting.seen_at ?? lastSighting.createdat))}, según ${lastSighting.user.name}`
    : capitalizeFirst(timeAgo(createdat));

  return (
    <section className="bg-muted overflow-hidden rounded-[20px] sm:rounded-3xl">
      <div className="flex flex-col gap-0.5 px-4 pt-3.5 pb-3 sm:gap-1 sm:px-5 sm:pt-[18px] sm:pb-4">
        <span className="text-muted-foreground text-[13px] font-semibold sm:text-[15px]">
          {title}
        </span>
        <span className="font-display text-foreground text-xl font-bold sm:text-2xl lg:text-[26px]">
          {place || "Lugar sin indicar"}
        </span>
        {when && (
          <span className="text-muted-foreground text-sm sm:text-base">
            {when}
          </span>
        )}
      </div>
      {location && (
        <div className="px-3 pb-3">
          <Map
            lat={location.lat}
            lng={location.lng}
            label={`Mapa de dónde está ${label}`}
            height="h-44 sm:h-56 lg:h-64"
          />
        </div>
      )}
    </section>
  );
};

const capitalizeFirst = (value: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : value;

export default LastSeenCard;
