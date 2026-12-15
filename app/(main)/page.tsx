"use client";

import { useState } from "react";
import Link from "next/link";
import ReportCard from "@/components/ReportCard";
import Titles from "@/components/Titles";
import { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { useGetReports } from "@/hooks/useGetReports";
import { Shelters } from "@/components/Shelters";
import FAQ from "@/components/FAQ";
import InstallNudge from "@/components/InstallNudge";
import SeasonBanner from "@/components/home/SeasonBanner";
import NeighborhoodSection from "@/components/home/NeighborhoodSection";
import HolidaySection from "@/components/home/HolidaySection";
import PosterPromo from "@/components/home/PosterPromo";

const filters = [
  { value: "todos", label: "Todos" },
  { value: Status.Perdido, label: "Perdidos" },
  { value: Status.Encontrado, label: "Encontrados" },
  { value: Status.Transito, label: "En tránsito" },
] as const;

type Filter = (typeof filters)[number]["value"];

const statusOf = (report: Report) =>
  report.status ?? (report.istransit ? Status.Transito : Status.Perdido);

const isToday = (date: string) =>
  new Date(date).toDateString() === new Date().toDateString();

export default function Home() {
  const { data: reports, isLoading, isError } = useGetReports();
  const [filter, setFilter] = useState<Filter>("todos");

  const all: Report[] = [...(reports ?? [])].sort(
    (a, b) => new Date(b.createdat).getTime() - new Date(a.createdat).getTime(),
  );
  const visible = all
    .filter((report) => filter === "todos" || statusOf(report) === filter)
    .slice(0, 8);

  const searching = all.filter(
    (report) => statusOf(report) !== Status.Encontrado,
  ).length;
  const newToday = all.filter((report) => isToday(report.createdat)).length;

  return (
    <div className="pb-4">
      <SeasonBanner />
      <InstallNudge />
      <Titles />

      {(searching > 0 || newToday > 0) && (
        <section className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="bg-muted flex flex-wrap items-center gap-x-7 gap-y-2 rounded-[18px] px-5 py-4">
            <span className="text-muted-foreground basis-full text-sm font-semibold sm:basis-auto">
              Hoy en Bernal
            </span>
            {searching > 0 && (
              <span className="flex items-baseline gap-1.5">
                <span className="font-display text-brand text-[28px] font-extrabold tabular-nums">
                  {searching}
                </span>
                <span className="text-muted-foreground text-sm">
                  buscando casa
                </span>
              </span>
            )}
            {newToday > 0 && (
              <span className="flex items-baseline gap-1.5">
                <span className="font-display text-brand text-[28px] font-extrabold tabular-nums">
                  {newToday}
                </span>
                <span className="text-muted-foreground text-sm">
                  {newToday === 1 ? "aviso nuevo" : "avisos nuevos"}
                </span>
              </span>
            )}
          </div>
        </section>
      )}

      <NeighborhoodSection reports={all} />

      <section className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pt-7 pb-10 sm:gap-5 sm:px-8 sm:pt-12 sm:pb-14">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-foreground text-[25px] font-extrabold tracking-[-0.015em] sm:text-[34px]">
            Buscando hogar
          </h2>
          <Link
            href="/report"
            className="text-brand text-[15px] font-semibold sm:hidden"
          >
            Ver todos
          </Link>
          <div className="-mx-5 flex w-[calc(100%+2.5rem)] gap-2 overflow-x-auto px-5 sm:mx-0 sm:w-auto sm:px-0">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                aria-pressed={filter === item.value}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors sm:px-4 sm:text-[15px] ${
                  filter === item.value
                    ? "border-brand bg-brand text-white"
                    : "border-input text-brand hover:bg-brand-soft bg-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading && (
          <p className="text-muted-foreground py-10 text-center">
            Cargando avisos...
          </p>
        )}
        {isError && (
          <p className="text-lost py-10 text-center">
            No pudimos cargar los avisos. Probá de nuevo en un rato.
          </p>
        )}
        {!isLoading && !isError && visible.length === 0 && (
          <p className="text-muted-foreground py-10 text-center">
            No hay avisos en esta categoría.
          </p>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] sm:gap-4.5">
          {visible.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>

        <Link
          href="/report"
          className="border-input text-brand hover:bg-brand-soft flex h-12.5 items-center justify-center self-stretch rounded-[14px] border-[1.5px] px-7 font-semibold transition-colors sm:self-center"
        >
          Ver todos los reportes
        </Link>
      </section>

      <HolidaySection />
      <PosterPromo />
      <Shelters />
      <FAQ />
    </div>
  );
}
