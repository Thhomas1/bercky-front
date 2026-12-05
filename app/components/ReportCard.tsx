"use client";

import Image from "next/image";
import Link from "next/link";
import { PawPrint } from "lucide-react";
import { motion } from "motion/react";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { statusNames, statusStyles } from "@/types/animal";

const timeAgo = (date: string) => {
  const minutes = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
  if (Number.isNaN(minutes) || minutes < 0) return "";
  if (minutes < 60) return `hace ${Math.max(minutes, 1)} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "ayer" : `hace ${days} días`;
};

export const ReportCard = ({ report }: { report: Report }) => {
  const animalName =
    report.animal_name?.trim() ||
    (report.animal_type
      ? `${report.animal_type.charAt(0).toUpperCase()}${report.animal_type.slice(1)} sin nombre`
      : `Mascota #${report.animal_id}`);

  const status =
    report.status ?? (report.istransit ? Status.Transito : Status.Perdido);

  const hasValidPhoto = report.photo && report.photo.startsWith("http");

  const zone = report.zonereport?.trim() || "Zona sin indicar";
  const when = timeAgo(report.createdat);

  return (
    <Link href={`/report/${report.id}`} className="block h-full">
      <motion.article
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="bg-card flex h-full flex-col overflow-hidden rounded-[18px] border sm:rounded-[20px]"
      >
        <div className="bg-photo text-brand/40 relative aspect-square w-full">
          {hasValidPhoto ? (
            <Image
              src={report.photo as string}
              alt={animalName}
              fill
              sizes="(min-width: 640px) 25vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5">
              <PawPrint className="size-8" strokeWidth={1.6} />
              <span className="text-muted-foreground text-xs">Sin foto</span>
            </div>
          )}
          <span
            className={`absolute top-2 left-2 rounded-full px-2.5 py-1 text-xs font-bold sm:top-2.5 sm:left-2.5 sm:text-[13px] ${statusStyles[status]}`}
          >
            {statusNames[status]}
          </span>
        </div>
        <div className="flex flex-col gap-1 px-3 pt-2.5 pb-3 sm:px-4 sm:pt-3.5 sm:pb-4">
          <h3 className="font-display text-foreground text-lg leading-tight font-bold sm:text-[21px]">
            {animalName}
          </h3>
          {report.description?.trim() && (
            <p className="text-muted-foreground line-clamp-1 text-[13px] sm:text-[15px]">
              {report.description}
            </p>
          )}
          <p className="text-muted-foreground text-[13px] sm:text-sm">
            {when ? `${zone}, ${when}` : zone}
          </p>
        </div>
      </motion.article>
    </Link>
  );
};

export default ReportCard;
