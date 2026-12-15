"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Map as MapIcon, PawPrint } from "lucide-react";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { statusNames, statusStyles } from "@/types/animal";
import {
  hasLocation,
  hasPhoto,
  isWithinDays,
  listName,
  listStatus,
  timeAgo,
} from "@/lib/report";
import { pinColors } from "./pins";

const NeighborhoodMap = dynamic(() => import("./NeighborhoodMap"), {
  ssr: false,
  loading: () => <div className="bg-photo h-full w-full animate-pulse" />,
});

const legend = [
  { status: Status.Perdido, label: "Perdidos" },
  { status: Status.Visto, label: "Vistos" },
  { status: Status.Encontrado, label: "Encontrados" },
  { status: Status.Transito, label: "En tránsito" },
];

const Thumb = ({ report, size }: { report: Report; size: string }) => (
  <span
    className={`bg-photo text-brand/40 relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl ${size}`}
  >
    {hasPhoto(report.photo) ? (
      <Image
        src={report.photo}
        alt=""
        fill
        sizes="56px"
        className="object-cover"
      />
    ) : (
      <PawPrint className="size-5" strokeWidth={1.8} />
    )}
  </span>
);

export const NeighborhoodSection = ({ reports }: { reports: Report[] }) => {
  const located = reports
    .filter(hasLocation)
    .sort(
      (a, b) =>
        new Date(b.createdat).getTime() - new Date(a.createdat).getTime(),
    );
  const week = located.filter((r) => isWithinDays(r.createdat, 7));
  const points = week.length ? week : located.slice(0, 12);
  const [picked, setPicked] = useState<number>();

  if (!points.length) return null;

  const selected = points.find((p) => p.id === picked) ?? points[0];
  const status = listStatus(selected);
  const counts = legend.map((item) => ({
    ...item,
    count: points.filter((p) => listStatus(p) === item.status).length,
  }));

  return (
    <section
      id="barrio"
      className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pt-8 sm:gap-5 sm:px-8 sm:pt-12"
    >
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-display text-foreground text-[25px] font-extrabold tracking-[-0.015em] sm:text-[34px]">
            El barrio esta semana
          </h2>
          <p className="text-muted-foreground text-[15px] sm:text-[17px]">
            {week.length
              ? "Dónde se perdieron en los últimos 7 días."
              : "Esta semana no hubo avisos nuevos. Estos son los últimos."}
          </p>
        </div>
        <Link
          href="/mapa"
          className="text-brand hidden shrink-0 items-center gap-1.5 text-[15px] font-semibold sm:flex"
        >
          <MapIcon className="size-4" />
          Abrir mapa
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
        <div className="relative isolate h-[360px] min-w-0 overflow-hidden rounded-[24px] border sm:h-[460px] lg:order-2 lg:h-[540px]">
          <NeighborhoodMap
            points={points}
            selectedId={selected.id}
            onSelect={setPicked}
            lockOnTouch
          />
          <Link
            href={`/report/${selected.id}`}
            className="absolute inset-x-3 bottom-3 z-[500] flex items-center gap-3 rounded-2xl bg-white p-2.5 shadow-[0_6px_18px_rgba(15,27,61,0.16)] sm:right-auto sm:bottom-4 sm:left-4 sm:w-[360px]"
          >
            <Thumb report={selected} size="size-14" />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="flex items-center gap-2">
                <span className="font-display text-foreground truncate text-[17px] font-extrabold">
                  {listName(selected)}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${statusStyles[status]}`}
                >
                  {statusNames[status]}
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
        </div>

        <div className="flex flex-col gap-3 lg:order-1">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {counts.map((item) => (
              <div
                key={item.status}
                className="bg-muted flex flex-col gap-1 rounded-2xl px-3 py-3 sm:px-4"
              >
                <span className="font-display text-foreground text-[26px] leading-none font-extrabold tabular-nums sm:text-[30px]">
                  {item.count}
                </span>
                <span className="text-muted-foreground flex items-center gap-1.5 text-[13px] sm:text-sm">
                  <span
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ background: pinColors[item.status] }}
                  />
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <ul className="flex flex-col overflow-hidden rounded-[20px] border">
            {points.slice(0, 5).map((p) => {
              const s = listStatus(p);
              const active = p.id === selected.id;
              return (
                <li key={p.id} className="border-t first:border-t-0">
                  <button
                    type="button"
                    onClick={() => setPicked(p.id)}
                    aria-pressed={active}
                    className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors sm:px-4 ${
                      active ? "bg-brand-soft" : "hover:bg-muted bg-white"
                    }`}
                  >
                    <Thumb report={p} size="size-11" />
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="text-foreground truncate text-[15px] font-semibold">
                        {listName(p)}
                      </span>
                      <span className="text-muted-foreground truncate text-[13px]">
                        {[p.zonereport?.trim(), timeAgo(p.createdat)]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${statusStyles[s]}`}
                    >
                      {statusNames[s]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <Link
            href="/mapa"
            className="border-input text-brand hover:bg-brand-soft flex h-12 items-center justify-center gap-2 rounded-[14px] border-[1.5px] text-[15px] font-semibold transition-colors sm:hidden"
          >
            <MapIcon className="size-4" />
            Abrir el mapa completo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NeighborhoodSection;
