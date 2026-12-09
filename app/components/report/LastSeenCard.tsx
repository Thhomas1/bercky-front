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
    <section className="bg-muted overflow-hidden rounded-[20px] lg:rounded-[22px]">
      <div className="flex flex-col gap-0.5 px-4 pt-3.5 pb-3 lg:px-[18px] lg:pt-4">
        <span className="text-muted-foreground text-[13px] font-semibold lg:text-sm">
          {title}
        </span>
        <span className="font-display text-foreground text-xl font-bold lg:text-[22px]">
          {place || "Lugar sin indicar"}
        </span>
        {when && (
          <span className="text-muted-foreground text-sm lg:text-[15px]">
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
            height="h-44 lg:h-52"
          />
        </div>
      )}
    </section>
  );
};

const capitalizeFirst = (value: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : value;

export default LastSeenCard;
