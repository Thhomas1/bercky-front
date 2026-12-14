"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useGetReports } from "@/hooks/useGetReports";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { statusNames, statusStyles } from "@/types/animal";
import { hasLocation, listName, listStatus, timeAgo } from "@/lib/report";

const NeighborhoodMap = dynamic(
  () => import("@/components/home/NeighborhoodMap"),
  {
    ssr: false,
    loading: () => <div className="bg-photo h-full w-full animate-pulse" />,
  },
);

const filters = [
  { value: "todos", label: "Todos" },
  { value: Status.Perdido, label: "Perdidos" },
  { value: Status.Encontrado, label: "Encontrados" },
  { value: Status.Transito, label: "En tránsito" },
] as const;

type Filter = (typeof filters)[number]["value"];

export default function MapPage() {
  const { data, isLoading, isError } = useGetReports();
  const [filter, setFilter] = useState<Filter>("todos");
  const [picked, setPicked] = useState<number>();

  const points = ((data ?? []) as Report[])
    .filter(hasLocation)
    .filter((r) => filter === "todos" || listStatus(r) === filter)
    .sort(
      (a, b) =>
        new Date(b.createdat).getTime() - new Date(a.createdat).getTime(),
    );
  const selected = points.find((p) => p.id === picked) ?? points[0];

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pt-6 pb-28 sm:px-8 sm:pt-10 lg:pb-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-foreground text-[30px] leading-tight font-extrabold tracking-[-0.02em] sm:text-[44px]">
            Mapa de Bernal
          </h1>
          <p className="text-muted-foreground text-[15px] sm:text-[17px]">
            Todos los avisos con ubicación. Tocá un pin para ver el aviso.
          </p>
        </div>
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

      <div className="relative isolate h-[68dvh] min-h-[420px] overflow-hidden rounded-[24px] border">
        {isLoading && <div className="bg-photo h-full w-full animate-pulse" />}
        {isError && (
          <p className="text-lost flex h-full items-center justify-center px-6 text-center">
            No pudimos cargar los avisos. Probá de nuevo en un rato.
          </p>
        )}
        {!isLoading && !isError && (
          <NeighborhoodMap
            points={points}
            selectedId={selected?.id}
            onSelect={setPicked}
          />
        )}
        {selected && (
          <Link
            href={`/report/${selected.id}`}
            className="absolute inset-x-3 bottom-3 z-[500] flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_6px_18px_rgba(15,27,61,0.16)] sm:right-auto sm:bottom-4 sm:left-4 sm:w-[360px]"
          >
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex items-center gap-2">
                <span className="font-display text-foreground truncate text-[17px] font-extrabold">
                  {listName(selected)}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${statusStyles[listStatus(selected)]}`}
                >
                  {statusNames[listStatus(selected)]}
                </span>
              </span>
              <span className="text-muted-foreground truncate text-[13px]">
                {[selected.zonereport?.trim(), timeAgo(selected.createdat)]
                  .filter(Boolean)
                  .join(" · ")}
              </span>
            </span>
            <ChevronRight className="text-brand size-5 shrink-0" />
          </Link>
        )}
        {!isLoading && !isError && !points.length && (
          <p className="text-muted-foreground absolute inset-x-0 top-6 z-[500] mx-auto w-fit rounded-xl bg-white px-4 py-2 text-sm shadow">
            No hay avisos con ubicación en esta categoría.
          </p>
        )}
      </div>
    </div>
  );
}
