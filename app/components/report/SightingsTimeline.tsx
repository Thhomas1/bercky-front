import Image from "next/image";
import { Status } from "@/types/enums";
import type { Comment } from "@/types/comment";
import { originLabel, timeAgo } from "@/lib/report";

interface SightingsTimelineProps {
  sightings: Comment[];
  status: Status;
  origin: string;
  createdat: string;
  author?: string;
}

const capitalizeFirst = (value: string) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : value;

export const SightingsTimeline = ({
  sightings,
  status,
  origin,
  createdat,
  author,
}: SightingsTimelineProps) => {
  const neighbours = new Set(sightings.map((sighting) => sighting.user.id))
    .size;

  return (
    <section className="flex flex-col gap-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-display text-foreground text-[22px] font-extrabold tracking-[-0.01em] sm:text-[26px] lg:text-[30px]">
          Avistamientos
        </h2>
        {neighbours > 0 && (
          <span className="text-muted-foreground text-sm tabular-nums">
            {neighbours === 1
              ? "1 vecino lo vio"
              : `${neighbours} vecinos lo vieron`}
          </span>
        )}
      </div>

      {sightings.length === 0 && (
        <p className="text-muted-foreground text-[15px] leading-relaxed">
          Todavía nadie avisó que lo vio. Compartir el reporte ayuda a que
          llegue a más vecinos.
        </p>
      )}

      <ol className="flex flex-col">
        {sightings.map((sighting, index) => (
          <TimelineItem
            key={sighting.id}
            highlight={index === 0}
            title={sighting.place || "Lugar sin indicar"}
            meta={`${capitalizeFirst(timeAgo(sighting.seen_at ?? sighting.createdat))}, ${sighting.user.name}`}
            note={noteOf(sighting)}
            photo={sighting.photo}
          />
        ))}
        <TimelineItem
          origin
          last
          title={`${originLabel(status)} ${origin || "un lugar sin indicar"}`}
          meta={`${capitalizeFirst(timeAgo(createdat))}${author ? `, según ${author}` : ""}`}
        />
      </ol>
    </section>
  );
};

const noteOf = (sighting: Comment) => {
  const prefix = /^Lo vi en .+?, .+?\.\s?/;
  return sighting.content.replace(prefix, "").trim();
};

const TimelineItem = ({
  title,
  meta,
  note,
  photo,
  highlight,
  origin,
  last,
}: {
  title: string;
  meta: string;
  note?: string;
  photo?: string | null;
  highlight?: boolean;
  origin?: boolean;
  last?: boolean;
}) => (
  <li className="flex gap-3.5">
    <div className="flex w-4 shrink-0 flex-col items-center">
      <span
        className={`mt-1 shrink-0 rounded-full ${
          highlight
            ? "bg-brand size-4 ring-4 ring-[#e2e9f8]"
            : origin
              ? "bg-lost size-3 ring-4 ring-white"
              : "size-3 bg-[#8fa4d6] ring-4 ring-white"
        }`}
      />
      {!last && <span className="bg-border my-1 w-0.5 flex-1" />}
    </div>
    <div className="flex min-w-0 flex-col gap-0.5 pb-5">
      <span className="text-foreground text-base font-bold sm:text-lg">
        {title}
      </span>
      <span className="text-muted-foreground text-sm sm:text-[15px]">
        {meta}
      </span>
      {note && (
        <p className="text-muted-foreground mt-0.5 text-[15px] leading-relaxed sm:text-[17px]">
          {note}
        </p>
      )}
      {photo && (
        <div className="relative mt-2 h-[72px] w-24 overflow-hidden rounded-xl">
          <Image
            src={photo}
            alt={`Foto del avistamiento en ${title}`}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
      )}
    </div>
  </li>
);

export default SightingsTimeline;
