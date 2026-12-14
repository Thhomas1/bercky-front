"use client";

import Image from "next/image";
import Link from "next/link";
import { PawPrint, Pencil, Printer } from "lucide-react";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { statusNames, statusStyles } from "@/types/animal";
import { capitalize, reportUrl, timeAgo } from "@/lib/report";
import { ShareButton } from "@/components/report/ShareButton";

interface MyReportsProps {
  reports: Report[];
  isLoading: boolean;
}

const statusOf = (report: Report) =>
  report.status ?? (report.istransit ? Status.Transito : Status.Perdido);

const titleOf = (report: Report) =>
  report.animal_name?.trim() && report.animal_name !== "desconocido"
    ? report.animal_name
    : report.animal_type
      ? capitalize(report.animal_type)
      : `Reporte #${report.id}`;

export const MyReports = ({ reports, isLoading }: MyReportsProps) => (
  <section className="flex flex-col gap-3.5">
    <h2 className="font-display text-foreground text-2xl font-extrabold tracking-[-0.015em] sm:text-[28px]">
      Tus reportes
    </h2>

    {isLoading && (
      <p className="text-muted-foreground text-sm">Cargando reportes...</p>
    )}

    {!isLoading && reports.length === 0 && (
      <div className="bg-muted flex flex-col items-start gap-2 rounded-[18px] px-4 py-4">
        <p className="text-muted-foreground text-[15px]">
          Todavía no publicaste ningún reporte.
        </p>
        <Link
          href="/report/create"
          className="text-brand text-[15px] font-bold hover:underline"
        >
          Publicar un aviso
        </Link>
      </div>
    )}

    <div className="grid gap-3 sm:grid-cols-2">
      {reports.map((report) => {
        const status = statusOf(report);
        const title = titleOf(report);
        return (
          <article
            key={report.id}
            className="flex flex-col gap-3 rounded-[18px] border p-3"
          >
            <Link href={`/report/${report.id}`} className="flex gap-3">
              <span className="bg-photo text-brand/40 relative flex size-19 shrink-0 items-center justify-center overflow-hidden rounded-xl">
                {report.photo?.startsWith("http") ? (
                  <Image
                    src={report.photo}
                    alt={`Foto de ${title}`}
                    fill
                    sizes="76px"
                    className="object-cover"
                  />
                ) : (
                  <PawPrint className="size-7" strokeWidth={1.6} />
                )}
              </span>
              <span className="flex min-w-0 flex-col gap-1">
                <span
                  className={`self-start rounded-full px-2.5 py-0.5 text-xs font-bold ${statusStyles[status]}`}
                >
                  {statusNames[status]}
                </span>
                <span className="font-display text-foreground truncate text-[19px] leading-tight font-bold">
                  {title}
                </span>
                <span className="text-muted-foreground truncate text-[13px]">
                  Publicado {timeAgo(report.createdat)}
                  {report.zonereport ? `, ${report.zonereport}` : ""}
                </span>
              </span>
            </Link>
            <div className="flex gap-2">
              <ShareButton
                text={`Ayudame a difundir: ${title} en ${report.zonereport || "Bernal"}.`}
                url={reportUrl(report.id)}
                className="h-[42px] flex-1 rounded-xl text-sm sm:h-[42px] sm:text-sm"
              />
              <Link
                href={`/report/${report.id}/edit`}
                className="bg-brand-soft text-brand flex h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold"
              >
                <Pencil className="size-4" />
                Editar
              </Link>
              <Link
                href={`/cartel/${report.id}`}
                className="bg-brand-soft text-brand flex h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold"
              >
                <Printer className="size-4" />
                Cartel
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  </section>
);

export default MyReports;
