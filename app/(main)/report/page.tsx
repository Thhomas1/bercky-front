"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ReportCard } from "@/components/ReportCard";
import { PublishCard } from "@/components/report/PublishCard";
import { useGetReportsPage } from "@/hooks/useGetReportsPage";
import { useGetReports } from "@/hooks/useGetReports";
import type { Report } from "@/types/report";
import { listStatus } from "@/lib/report";
import { Status } from "@/types/enums";
import { filters } from "@/lib/utils";

const PET = {
  dog: {
    d: "M12 5.6c1.6 0 3 .4 4.2 1.2.7-.6 1.6-.9 2.5-.8 1.7.4 2.7 2.6 2.2 5.2-.3 1.5-1.2 2.1-2 1.8.1 3.9-3 7-6.9 7s-7-3.1-6.9-7c-.8.3-1.7-.3-2-1.8-.5-2.6.5-4.8 2.2-5.2.9-.1 1.8.2 2.5.8 1.2-.8 2.6-1.2 4.2-1.2Z",
    eyes: [
      [9.4, 12],
      [14.6, 12],
    ],
  },
  cat: {
    d: "M5 3.5 9.2 7.4h5.6L19 3.5v9.3c0 4.1-3.1 7.2-7 7.2s-7-3.1-7-7.2Z",
    eyes: [
      [9.3, 12.2],
      [14.7, 12.2],
    ],
  },
};

const BandPet = ({
  kind,
  color,
  x,
  y,
  s,
}: {
  kind: keyof typeof PET;
  color: string;
  x: number;
  y: number;
  s: number;
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d={PET[kind].d}
      fill={color}
      stroke="#fff"
      strokeWidth="1.6"
      strokeLinejoin="round"
      paintOrder="stroke"
    />
    {PET[kind].eyes.map(([cx, cy]) => (
      <circle key={cx} cx={cx} cy={cy} r="1.25" fill="#fff" />
    ))}
  </g>
);

export const ReportPage = () => {
  const [filter, setFilter] = useState<Status | null>(null);
  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetReportsPage(filter);
  const visibleReports = data?.pages.flat() ?? [];
  const { data: all } = useGetReports();
  const reports = (all ?? []) as Report[];
  const searching = reports.filter(
    (r) => listStatus(r) !== Status.Encontrado,
  ).length;
  const today = new Date().toDateString();
  const newToday = reports.filter(
    (r) => new Date(r.createdat).toDateString() === today,
  ).length;

  // invisible marker after the grid: when it scrolls into view, load the next page
  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasNextPage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isFetchingNextPage) fetchNextPage();
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="pb-32 lg:pb-16">
      <section className="bg-brand relative isolate overflow-hidden text-white">
        <svg
          viewBox="0 0 1400 400"
          preserveAspectRatio="xMaxYMid slice"
          className="absolute inset-0 -z-10 size-full"
          aria-hidden="true"
        >
          <g stroke="#fff" strokeOpacity="0.09" strokeWidth="14">
            <path d="M-100 260 1500 -200M-100 460 1500 0M-100 660 1500 200" />
            <path d="M120 -50 360 900M420 -50 660 900M720 -50 960 900M1020 -50 1260 900M1320 -50 1560 900" />
          </g>
          <path
            d="M-100 380 1500 0"
            stroke="#fff"
            strokeOpacity="0.22"
            strokeWidth="6"
            strokeDasharray="20 12"
          />
          <g className="hidden sm:inline">
            <BandPet kind="dog" color="#DC2626" x={1080} y={70} s={3.6} />
            <BandPet kind="cat" color="#16A34A" x={1220} y={150} s={3} />
          </g>
        </svg>
        <svg
          viewBox="0 0 100 64"
          className="absolute right-3 bottom-1.5 -z-10 w-[64px] sm:hidden"
          aria-hidden="true"
        >
          <BandPet kind="dog" color="#DC2626" x={2} y={2} s={2.3} />
          <BandPet kind="cat" color="#16A34A" x={52} y={14} s={1.9} />
        </svg>
        <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-5 pt-7 pb-8 sm:px-8 sm:pt-11 sm:pb-12 lg:max-w-7xl">
          <h1 className="font-display text-[34px] leading-none font-black tracking-[-0.03em] sm:text-[56px]">
            Reportes de Bernal
          </h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-[#C5D0EC] sm:text-lg">
            Los más nuevos primero. Si reconocés a alguno, entrá y avisá.
          </p>
          {(searching > 0 || newToday > 0) && (
            <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
              {searching > 0 && (
                <span className="flex items-baseline gap-2">
                  <span className="font-display text-[28px] font-black tabular-nums">
                    {searching}
                  </span>
                  <span className="text-[15px] text-[#C5D0EC]">
                    buscando hogar
                  </span>
                </span>
              )}
              {newToday > 0 && (
                <span className="flex items-baseline gap-2">
                  <span className="font-display text-[28px] font-black tabular-nums">
                    {newToday}
                  </span>
                  <span className="text-[15px] text-[#C5D0EC]">
                    {newToday === 1 ? "nuevo hoy" : "nuevos hoy"}
                  </span>
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="sticky top-[69px] z-30 border-b border-[#E3E8F2] bg-white/95 shadow-[0_6px_16px_rgba(15,27,61,0.06)] backdrop-blur-md sm:top-[77px]">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3 sm:px-8 lg:max-w-7xl">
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
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 pt-5 sm:px-8 sm:pt-7 lg:max-w-7xl">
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

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-4.5 lg:grid-cols-[repeat(auto-fill,minmax(270px,1fr))] lg:gap-5.5">
          {!isLoading && !isError && <PublishCard />}
          {visibleReports.map((report) => (
            <ReportCard key={report.id} report={report} large />
          ))}
        </div>

        <div ref={sentinel} aria-hidden />
        {isFetchingNextPage && (
          <p className="text-muted-foreground py-4 text-center">
            Cargando más reportes...
          </p>
        )}

        <Link
          href="/report/create"
          aria-label="Publicar un aviso"
          title="Publicar un aviso"
          className="bg-brand fixed right-4 bottom-28 z-40 flex size-14 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95 sm:right-8 lg:hidden"
        >
          <Plus className="size-7" strokeWidth={2.5} />
        </Link>
      </div>
    </div>
  );
};

export default ReportPage;
