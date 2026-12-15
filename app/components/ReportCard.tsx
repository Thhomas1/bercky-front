"use client";

import Image from "next/image";
import Link from "next/link";
import { PawPrint } from "lucide-react";
import { motion } from "motion/react";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { statusNames } from "@/types/animal";
import { isKnown, timeAgo } from "@/lib/report";
import { pinColors } from "@/components/home/pins";

export const tint: Record<
  Status,
  { card: string; label: string; time: string }
> = {
  [Status.Perdido]: { card: "#FEF2F2", label: "#B42318", time: "#8B5A5A" },
  [Status.Transito]: { card: "#FEF9E7", label: "#8A6100", time: "#8A7440" },
  [Status.Encontrado]: { card: "#F0FDF4", label: "#146C34", time: "#4F7A5C" },
  [Status.Visto]: { card: "#F5F3FF", label: "#6D28D9", time: "#7C6AA8" },
};

export const ReportCard = ({
  report,
  large = false,
}: {
  report: Report;
  large?: boolean;
}) => {
  const lg = (classes: string) => (large ? ` ${classes}` : "");
  const animalName =
    (isKnown(report.animal_name) && report.animal_name) ||
    (report.animal_type
      ? `${report.animal_type.charAt(0).toUpperCase()}${report.animal_type.slice(1)} sin nombre`
      : `Mascota #${report.animal_id}`);

  const status =
    report.status ?? (report.istransit ? Status.Transito : Status.Perdido);

  const hasValidPhoto = report.photo && report.photo.startsWith("http");

  const zone = report.zonereport?.trim() || "Zona sin indicar";
  const when = timeAgo(report.createdat)
    .replace("hace más de un mes", "+1 mes")
    .replace("hace ", "");
  const tone = tint[status];

  return (
    <Link href={`/report/${report.id}`} className="block h-full">
      <motion.article
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        style={{ background: tone.card }}
        className={`flex h-full flex-col gap-1.5 rounded-[18px] p-1.5 sm:gap-2 sm:rounded-[20px] sm:p-2${lg("lg:rounded-[22px]")}`}
      >
        <div
          className={`text-brand/40 relative aspect-square w-full overflow-hidden rounded-[13px] bg-white sm:rounded-[14px]${lg("lg:rounded-2xl")}`}
        >
          {hasValidPhoto ? (
            <Image
              src={report.photo as string}
              alt={animalName}
              fill
              sizes={
                large
                  ? "(min-width: 1024px) 320px, (min-width: 640px) 25vw, 50vw"
                  : "(min-width: 640px) 25vw, 50vw"
              }
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5">
              <PawPrint className="size-8" strokeWidth={1.6} />
              <span className="text-muted-foreground text-xs">Sin foto</span>
            </div>
          )}
        </div>
        <div
          className={`flex flex-1 flex-col gap-0.5 px-1.5 pb-1.5 sm:px-2 sm:pb-2${lg("lg:gap-1 lg:pt-1")}`}
        >
          <h3
            className={`font-display text-foreground truncate text-lg leading-tight font-bold sm:text-[21px]${lg("lg:text-[23px]")}`}
          >
            {animalName}
          </h3>
          <p
            className={`text-muted-foreground truncate text-[13px] sm:text-sm${lg("lg:text-[15px]")}`}
          >
            {zone}
          </p>
          <div className="mt-auto flex items-center justify-between gap-2 pt-1.5">
            <span
              className={`flex min-w-0 items-center gap-1.5 text-xs font-bold sm:text-[13px]${lg("lg:text-sm")}`}
              style={{ color: tone.label }}
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ background: pinColors[status] }}
              />
              <span className="truncate">{statusNames[status]}</span>
            </span>
            {when && (
              <span
                className={`shrink-0 text-xs tabular-nums sm:text-[13px]${lg("lg:text-sm")}`}
                style={{ color: tone.time }}
              >
                {when}
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </Link>
  );
};

export default ReportCard;
