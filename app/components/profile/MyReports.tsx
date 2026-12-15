"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PawPrint, Pencil, Printer } from "lucide-react";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { statusNames } from "@/types/animal";
import { capitalize, reportUrl, timeAgo } from "@/lib/report";
import { ShareButton } from "@/components/report/ShareButton";
import { tint } from "@/components/ReportCard";
import { pinColors } from "@/components/home/pins";
import { ReturnedHomeButton } from "./ReturnedHomeButton";

interface MyReportsProps {
  reports: Report[];
  isLoading: boolean;
}

export const statusOf = (report: Report) =>
  report.status ?? (report.istransit ? Status.Transito : Status.Perdido);

const titleOf = (report: Report) =>
  report.animal_name?.trim() && report.animal_name !== "desconocido"
    ? report.animal_name
    : report.animal_type
      ? capitalize(report.animal_type)
      : `Reporte #${report.id}`;

type Tab = "activos" | "cerrados";

export const MyReports = ({ reports, isLoading }: MyReportsProps) => {
  const [tab, setTab] = useState<Tab>("activos");
  const closed = reports.filter((r) => statusOf(r) === Status.Encontrado);
  const open = reports.filter((r) => statusOf(r) !== Status.Encontrado);
  const shown = tab === "activos" ? open : closed;
  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "activos", label: "Activos", count: open.length },
    { id: "cerrados", label: "Cerrados", count: closed.length },
  ];

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-foreground text-[26px] font-black tracking-[-0.02em] sm:text-[28px]">
          Tus avisos
        </h2>
        <div
          role="tablist"
          aria-label="Tus avisos"
          className="grid grid-cols-2 gap-1 rounded-[14px] bg-[#EEF2FB] p-1"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-[10px] px-4 py-2 text-sm font-bold transition-colors ${
                tab === t.id
                  ? "text-brand bg-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label} · {t.count}
            </button>
          ))}
        </div>
      </div>

      {isLoading && (
        <p className="text-muted-foreground text-sm">Cargando avisos...</p>
      )}

      {!isLoading && shown.length === 0 && (
        <div className="bg-muted flex flex-col items-start gap-2 rounded-[18px] px-4 py-4">
          <p className="text-muted-foreground text-[15px]">
            {tab === "activos"
              ? "No tenés avisos activos."
              : "Todavía ninguno volvió a casa."}
          </p>
          {tab === "activos" && (
            <Link
              href="/report/create"
              className="text-brand text-[15px] font-bold hover:underline"
            >
              Publicar un aviso
            </Link>
          )}
        </div>
      )}

      <div className="grid gap-3 lg:grid-cols-2">
        {shown.map((report) => {
          const status = statusOf(report);
          const title = titleOf(report);
          return (
            <article
              key={report.id}
              style={{ background: tint[status].card }}
              className="flex flex-col gap-2 rounded-[22px] p-2"
            >
              <Link href={`/report/${report.id}`} className="flex gap-3">
                <span className="text-brand/30 relative flex size-21 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white">
                  {report.photo?.startsWith("http") ? (
                    <Image
                      src={report.photo}
                      alt={`Foto de ${title}`}
                      fill
                      sizes="84px"
                      className="object-cover"
                    />
                  ) : (
                    <PawPrint className="size-7" strokeWidth={1.6} />
                  )}
                </span>
                <span className="flex min-w-0 flex-col justify-center gap-0.5">
                  <span
                    className="flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: tint[status].label }}
                  >
                    <span
                      className="size-2 rounded-full"
                      style={{ background: pinColors[status] }}
                    />
                    {statusNames[status]}
                  </span>
                  <span className="font-display text-foreground truncate text-xl leading-tight font-extrabold">
                    {title}
                  </span>
                  <span className="text-muted-foreground truncate text-[13px]">
                    {[report.zonereport?.trim(), timeAgo(report.createdat)]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                  {report.comments_count !== undefined && (
                    <span className="text-brand text-[13px] font-bold">
                      {report.comments_count === 0
                        ? "Sin avistamientos"
                        : report.comments_count === 1
                          ? "1 avistamiento"
                          : `${report.comments_count} avistamientos`}
                    </span>
                  )}
                </span>
              </Link>
              <div className="grid grid-cols-3 gap-1.5">
                <Link
                  href={`/report/${report.id}/edit`}
                  className="text-brand flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white text-[13px] font-bold"
                >
                  <Pencil className="size-[15px]" />
                  Editar
                </Link>
                <Link
                  href={`/cartel/${report.id}`}
                  className="text-brand flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white text-[13px] font-bold"
                >
                  <Printer className="size-[15px]" />
                  Cartel
                </Link>
                <ShareButton
                  text={`Ayudame a difundir: ${title} en ${report.zonereport || "Bernal"}.`}
                  url={reportUrl(report.id)}
                  className="text-brand h-10 gap-1.5 rounded-xl bg-white text-[13px] font-bold hover:bg-white/80 sm:h-10 sm:text-[13px] [&_svg]:size-[15px]"
                />
              </div>
              {status !== Status.Encontrado && (
                <ReturnedHomeButton reportId={report.id} name={title} />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default MyReports;
