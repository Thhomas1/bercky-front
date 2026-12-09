"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ReportCard } from "@/components/ReportCard";
import { useGetReports } from "@/hooks/useGetReports";
import { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { filters } from "@/lib/utils";

const statusOf = (report: Report) =>
  report.status ?? (report.istransit ? Status.Transito : Status.Perdido);

export const ReportPage = () => {
  const { data: reports, isLoading, isError } = useGetReports();
  const [filter, setFilter] = useState<Status | null>(null);

  const sorted: Report[] = [...(reports ?? [])].sort(
    (a, b) => new Date(b.createdat).getTime() - new Date(a.createdat).getTime(),
  );
  const visibleReports = filter
    ? sorted.filter((report) => statusOf(report) === filter)
    : sorted;

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 pt-6 pb-32 sm:px-8 sm:pt-12">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-foreground text-[32px] leading-tight font-extrabold tracking-[-0.025em] sm:text-5xl">
          Reportes de Bernal
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg">
          Los más nuevos primero. Si reconocés a alguno, entrá y avisá.
        </p>
      </div>

      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map(({ label, value }) => (
          <button
            key={label}
            type="button"
            onClick={() => setFilter(value)}
            aria-pressed={filter === value}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors sm:px-4 sm:text-[15px] ${
              filter === value
                ? "border-brand bg-brand text-white"
                : "border-input text-brand hover:bg-brand-soft bg-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {isLoading && (
        <p className="text-muted-foreground py-10 text-center">
          Cargando reportes...
        </p>
      )}
      {isError && (
        <p className="text-destructive py-10 text-center">
          No pudimos cargar los reportes. Probá de nuevo en un rato.
        </p>
      )}
      {!isLoading && !isError && visibleReports.length === 0 && (
        <p className="text-muted-foreground py-10 text-center">
          No hay reportes en esta categoría.
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-4.5">
        {visibleReports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>

      <Link
        href="/report/create"
        aria-label="Publicar un aviso"
        title="Publicar un aviso"
        className="bg-brand fixed right-4 bottom-28 z-40 flex size-14 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-8"
      >
        <Plus className="size-7" strokeWidth={2.5} />
      </Link>
    </div>
  );
};

export default ReportPage;
