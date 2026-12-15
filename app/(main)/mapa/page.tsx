"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LocateFixed, PawPrint } from "lucide-react";
import { useGetReports } from "@/hooks/useGetReports";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { statusNames } from "@/types/animal";
import { hasLocation, listName, listStatus, timeAgo } from "@/lib/report";
import { pinColors } from "@/components/home/pins";
import { tint } from "@/components/ReportCard";
import { supabase } from "@/lib/supa";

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
  { value: Status.Visto, label: "Vistos" },
  { value: Status.Encontrado, label: "Encontrados" },
  { value: Status.Transito, label: "En tránsito" },
] as const;

type Filter = (typeof filters)[number]["value"];

const legend = [
  Status.Perdido,
  Status.Visto,
  Status.Transito,
  Status.Encontrado,
];

const shortAgo = (date: string) =>
  timeAgo(date).replace("hace más de un mes", "+1 mes").replace("hace ", "");

const hasPhoto = (r: Report) => !!r.photo && r.photo.startsWith("http");

const Thumb = ({ report, className }: { report: Report; className: string }) =>
  hasPhoto(report) ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={report.photo as string}
      alt=""
      className={`bg-white object-cover ${className}`}
    />
  ) : (
    <span
      className={`text-brand/30 flex items-center justify-center bg-white ${className}`}
    >
      <PawPrint className="size-7" strokeWidth={1.6} />
    </span>
  );

const StatusLine = ({ report }: { report: Report }) => {
  const status = listStatus(report);
  return (
    <span className="flex items-center justify-between gap-2 text-xs">
      <span
        className="flex min-w-0 items-center gap-1.5 font-bold"
        style={{ color: tint[status].label }}
      >
        <span
          className="size-2 shrink-0 rounded-full"
          style={{ background: pinColors[status] }}
        />
        <span className="truncate">{statusNames[status]}</span>
      </span>
      <span className="shrink-0" style={{ color: tint[status].time }}>
        {shortAgo(report.createdat)}
      </span>
    </span>
  );
};

export default function MapPage() {
  const router = useRouter();
  const { data, isLoading, isError } = useGetReports();
  const [filter, setFilter] = useState<Filter>("todos");
  const [picked, setPicked] = useState<number>();
  const [me, setMe] = useState<[number, number]>();
  const [geoError, setGeoError] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setLoggedIn(!!data.session));
  }, []);

  const points = ((data ?? []) as Report[])
    .filter(hasLocation)
    .filter((r) => filter === "todos" || listStatus(r) === filter)
    .sort(
      (a, b) =>
        new Date(b.createdat).getTime() - new Date(a.createdat).getTime(),
    );
  const selected = points.find((p) => p.id === picked) ?? points[0];

  useEffect(() => {
    const box = strip.current;
    const el = box?.querySelector<HTMLElement>(`[data-id="${selected?.id}"]`);
    if (!box || !el) return;
    const left =
      el.getBoundingClientRect().left -
      box.getBoundingClientRect().left +
      box.scrollLeft -
      18;
    box.scrollTo({ left, behavior: "smooth" });
  }, [selected?.id]);

  const choose = (id: number) =>
    id === selected?.id ? router.push(`/report/${id}`) : setPicked(id);

  const locate = () => {
    setGeoError(false);
    navigator.geolocation?.getCurrentPosition(
      (pos) => setMe([pos.coords.latitude, pos.coords.longitude]),
      () => setGeoError(true),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  const chips = (floating: boolean) =>
    filters.map((item) => (
      <button
        key={item.value}
        type="button"
        onClick={() => setFilter(item.value)}
        aria-pressed={filter === item.value}
        className={`shrink-0 rounded-full py-2 font-semibold whitespace-nowrap transition-colors ${
          floating
            ? "px-3.5 text-sm font-bold shadow-[0_4px_14px_rgba(15,27,61,0.16)]"
            : "border px-3 text-[13px]"
        } ${
          filter === item.value
            ? "border-brand bg-brand text-white"
            : "border-input text-brand hover:bg-brand-soft bg-white"
        }`}
      >
        {item.label}
      </button>
    ));

  return (
    <div className="relative flex h-[calc(100dvh-69px)] sm:h-[calc(100dvh-77px)]">
      <aside className="hidden w-[400px] shrink-0 flex-col border-r border-[#E3E8F2] bg-white lg:flex">
        <div className="flex flex-col gap-3 border-b border-[#E3E8F2] p-5 pb-4">
          <h1 className="font-display text-foreground text-[30px] leading-tight font-black tracking-[-0.02em]">
            El mapa de Bernal
          </h1>
          <p className="text-muted-foreground text-sm">
            {points.length === 1
              ? "1 aviso con ubicación"
              : `${points.length} avisos con ubicación`}
          </p>
          <div className="flex flex-wrap gap-1.5">{chips(false)}</div>
        </div>
        <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
          {points.map((p) => {
            const status = listStatus(p);
            const active = p.id === selected?.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setPicked(p.id)}
                aria-pressed={active}
                style={{ background: tint[status].card }}
                className={`flex items-center gap-3 rounded-[18px] border-2 p-2 text-left transition-colors ${
                  active ? "border-brand" : "border-transparent"
                }`}
              >
                <Thumb report={p} className="size-16 shrink-0 rounded-xl" />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="font-display text-foreground truncate text-lg font-bold">
                    {listName(p)}
                  </span>
                  <span className="text-muted-foreground truncate text-[13px]">
                    {p.zonereport?.trim() || "Zona sin indicar"}
                  </span>
                  <StatusLine report={p} />
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="relative isolate min-w-0 flex-1">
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
            me={me}
            wheelZoom
            controls={false}
            className="[&_.leaflet-tile-pane]:[filter:grayscale(1)_sepia(.2)_hue-rotate(190deg)_saturate(1.8)_brightness(1.03)]"
          />
        )}

        <div className="absolute inset-x-0 top-3 z-[500] flex gap-2 overflow-x-auto px-3 lg:hidden">
          {chips(true)}
        </div>

        {!isLoading && !isError && !points.length && (
          <p className="text-muted-foreground absolute inset-x-0 top-16 z-[500] mx-auto w-fit rounded-xl bg-white px-4 py-2 text-sm shadow lg:top-6">
            No hay avisos con ubicación en esta categoría.
          </p>
        )}

        {selected && (
          <div
            className="absolute top-5 right-5 z-[500] hidden w-[250px] flex-col gap-1.5 rounded-[20px] p-2 shadow-[0_12px_30px_rgba(15,27,61,0.22)] lg:flex"
            style={{ background: tint[listStatus(selected)].card }}
          >
            <Thumb report={selected} className="h-32 w-full rounded-[14px]" />
            <span className="flex flex-col gap-0.5 px-1.5 pb-1.5">
              <span className="font-display text-foreground truncate text-xl font-bold">
                {listName(selected)}
              </span>
              <span className="text-muted-foreground truncate text-[13px]">
                {selected.zonereport?.trim() || "Zona sin indicar"}
              </span>
              <StatusLine report={selected} />
              <Link
                href={`/report/${selected.id}`}
                className="bg-brand mt-2 flex h-10 items-center justify-center rounded-[10px] text-sm font-bold text-white"
              >
                Ver aviso
              </Link>
            </span>
          </div>
        )}

        <div
          className={`absolute right-3 z-[500] flex flex-col items-end gap-2 lg:right-5 lg:bottom-6 ${loggedIn ? "bottom-[332px]" : "bottom-[248px]"}`}
        >
          {geoError && (
            <span className="rounded-xl bg-white px-3 py-2 text-xs font-semibold shadow">
              No pudimos ver tu ubicación
            </span>
          )}
          <button
            type="button"
            onClick={locate}
            className="text-brand flex h-12 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-bold shadow-[0_6px_16px_rgba(15,27,61,0.2)] transition-transform active:scale-95"
          >
            <LocateFixed className="size-5" strokeWidth={2.2} />
            Cerca de mí
          </button>
        </div>

        <div className="absolute bottom-6 left-5 z-[500] hidden gap-3.5 rounded-[14px] bg-white px-3.5 py-2.5 text-[13px] font-bold shadow-[0_6px_16px_rgba(15,27,61,0.16)] lg:flex">
          {legend.map((status) => (
            <span
              key={status}
              className="flex items-center gap-1.5"
              style={{ color: tint[status].label }}
            >
              <span
                className="size-2.5 rounded-full"
                style={{ background: pinColors[status] }}
              />
              {statusNames[status]}
            </span>
          ))}
        </div>

        <div
          className={`absolute inset-x-0 bottom-0 z-[500] flex flex-col gap-2.5 rounded-t-3xl bg-white pt-2.5 shadow-[0_-8px_24px_rgba(15,27,61,0.12)] lg:hidden ${loggedIn ? "pb-[100px]" : "pb-4"}`}
        >
          <span className="h-1.5 w-10 self-center rounded-full bg-[#D5DCEB]" />
          <div className="flex items-baseline justify-between px-[18px]">
            <span className="font-display text-foreground text-lg font-extrabold">
              {points.length === 1
                ? "1 aviso en el mapa"
                : `${points.length} avisos en el mapa`}
            </span>
            <Link href="/report" className="text-brand text-sm font-bold">
              Ver lista
            </Link>
          </div>
          <div
            ref={strip}
            className="relative flex snap-x scroll-px-[18px] gap-2.5 overflow-x-auto px-[18px] pb-1"
          >
            {points.map((p) => {
              const active = p.id === selected?.id;
              return (
                <button
                  key={p.id}
                  data-id={p.id}
                  type="button"
                  onClick={() => choose(p.id)}
                  aria-pressed={active}
                  style={{ background: tint[listStatus(p)].card }}
                  className={`flex w-[150px] shrink-0 snap-start flex-col gap-1.5 rounded-[18px] border-2 p-1.5 text-left ${
                    active ? "border-brand" : "border-transparent"
                  }`}
                >
                  <Thumb
                    report={p}
                    className="h-[84px] w-full rounded-[13px]"
                  />
                  <span className="flex flex-col gap-0.5 px-1 pb-0.5">
                    <span className="font-display text-foreground truncate text-base font-bold">
                      {listName(p)}
                    </span>
                    <StatusLine report={p} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
