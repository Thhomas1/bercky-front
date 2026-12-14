"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Check, Megaphone } from "lucide-react";
import { ShareButton } from "@/components/report/ShareButton";
import { daysUntil, isHolidaySeason } from "@/lib/season";

const STORAGE_KEY = "fiestas-checklist";
const CHANGE_EVENT = "fiestas-checklist-change";

const phases = [
  {
    id: "antes",
    label: "Antes",
    hint: "Esta semana",
    items: [
      {
        title: "Chapita con tu teléfono",
        text: "Aunque no salga nunca a la calle. Es lo primero que mira quien lo encuentra.",
      },
      {
        title: "Foto nueva, de cara y de cuerpo entero",
        text: "Si se escapa, la vas a necesitar al toque para el aviso.",
      },
      {
        title: "Chip y datos al día",
        text: "Confirmá en tu veterinaria que el chip tenga tu teléfono actual.",
      },
    ],
  },
  {
    id: "noche",
    label: "La noche",
    hint: "24 y 31 a la noche",
    items: [
      {
        title: "Adentro desde temprano",
        text: "Puertas, ventanas y portones cerrados antes de que empiecen los cohetes.",
      },
      {
        title: "Un rincón tranquilo",
        text: "Su cama en un lugar sin ventanas, con algo que tenga tu olor.",
      },
      {
        title: "Ruido de fondo",
        text: "Música o la tele prendida ayudan a tapar los estruendos.",
      },
    ],
  },
  {
    id: "escapa",
    label: "Si se escapa",
    hint: "En la primera hora",
    items: [
      {
        title: "Publicalo en Bercky ya",
        text: "Con la foto nueva y la esquina donde lo viste por última vez.",
      },
      {
        title: "Recorré 10 cuadras",
        text: "Llamalo por su nombre. Asustados suelen esconderse cerca.",
      },
      {
        title: "Avisá a refugios y veterinarias",
        text: "Imprimí el cartel con QR y dejalo en los comercios del barrio.",
      },
    ],
  },
] as const;

type PhaseId = (typeof phases)[number]["id"];

const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener(CHANGE_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CHANGE_EVENT, cb);
  };
};
const readRaw = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
};
const parse = (raw: string): string[] => {
  try {
    const value = JSON.parse(raw);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};
const save = (done: string[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

// server (Node) and browser trig differ in the last digit -> hydration mismatch
const round = (n: number) => Math.round(n * 100) / 100;

const Burst = ({
  cx,
  cy,
  r,
  color,
  rays = 18,
  className,
}: {
  cx: number;
  cy: number;
  r: number;
  color: string;
  rays?: number;
  className?: string;
}) => (
  <g className={className}>
    <g fill={color}>
      {Array.from({ length: rays * 5 }, (_, i) => {
        const angle = (Math.floor(i / 5) / rays) * Math.PI * 2;
        const step = (i % 5) + 1;
        return (
          <circle
            key={i}
            cx={round(cx + Math.cos(angle) * ((r * step) / 5))}
            cy={round(cy + Math.sin(angle) * ((r * step) / 5) + step * step * 0.25)}
            r={0.6 + step * 0.32}
            opacity={0.25 + step * 0.15}
          />
        );
      })}
    </g>
    <circle cx={cx} cy={cy} r={2.5} fill="#fff" />
  </g>
);

const towers = [
  { x: -170, y: 92, w: 44, cols: 3, rows: 6 },
  { x: -110, y: 112, w: 34, cols: 2, rows: 4 },
  { x: -60, y: 84, w: 46, cols: 3, rows: 7 },
  { x: 8, y: 88, w: 44, cols: 3, rows: 6 },
  { x: 58, y: 108, w: 30, cols: 2, rows: 4 },
  { x: 262, y: 96, w: 34, cols: 2, rows: 5 },
  { x: 300, y: 78, w: 46, cols: 3, rows: 7 },
  { x: 372, y: 100, w: 34, cols: 2, rows: 5 },
  { x: 420, y: 86, w: 46, cols: 3, rows: 7 },
  { x: 482, y: 110, w: 34, cols: 2, rows: 4 },
];

const houseLights: [number, number][] = [
  [-150, 160],
  [-96, 158],
  [-40, 160],
  [12, 160],
  [26, 160],
  [52, 158],
  [92, 150],
  [246, 154],
  [286, 160],
  [318, 160],
  [332, 160],
  [378, 158],
  [432, 160],
  [490, 158],
];

const Fireworks = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 350 190"
    preserveAspectRatio="xMidYMax meet"
    className="absolute inset-0 h-full w-full"
  >
    <g fill="#fff" opacity="0.7">
      {Array.from({ length: 40 }, (_, i) => (
        <circle
          key={i}
          cx={((i * 73) % 750) - 200}
          cy={(i * 37) % 100}
          r={i % 3 ? 0.8 : 1.3}
        />
      ))}
    </g>
    <Burst
      cx={62}
      cy={48}
      r={30}
      color="#FFB547"
      className="animate-[pulse_3s_ease-in-out_infinite]"
    />
    <Burst
      cx={290}
      cy={40}
      r={24}
      color="#9DB4FF"
      className="animate-[pulse_3.6s_ease-in-out_0.8s_infinite]"
    />
    <Burst
      cx={196}
      cy={22}
      r={13}
      color="#FFFFFF"
      rays={14}
      className="animate-[pulse_2.8s_ease-in-out_1.6s_infinite]"
    />
    <g
      stroke="#FFCF85"
      strokeWidth="1"
      strokeDasharray="1 4"
      fill="none"
      opacity="0.6"
    >
      <path d="M62 80q-4 35 2 70" />
      <path d="M290 66q-4 37 2 74" />
    </g>
    {towers.map((t) => (
      <g key={t.x}>
        <rect x={t.x} y={t.y} width={t.w} height={190 - t.y} fill="#16285A" />
        {Array.from({ length: t.cols * t.rows }, (_, i) => {
          const c = i % t.cols;
          const row = Math.floor(i / t.cols);
          const on = (row * 7 + c * 3 + t.x + 6) % 5 === 0;
          return (
            <rect
              key={i}
              x={t.x + 6 + c * 12}
              y={t.y + 8 + row * 13}
              width={6}
              height={7}
              rx={1}
              fill={on ? "#FFB547" : "#22366E"}
              opacity={on ? 0.85 : 1}
            />
          );
        })}
      </g>
    ))}
    <g fill="#0F1B3D">
      <path d="M-200 190V146l22-16 22 16v8h36v-10l20-14 20 14v4h40v-6l20-16 20 16v48Z" />
      <path d="M350 190v-40h20l20-16 20 16v-6h38l20-14 20 14v6h40l22-16 22 16v40Z" />
      <path d="M0 190V150l20-16 20 16v-6h40v-8l18-14 18 14V190Z" />
      <path d="M234 190V140l20-16 20 16v10h30v-8l22-16 24 16v48Z" />
      <path d="M106 190V96l69-38 69 38v94Z" />
    </g>
    {houseLights.map(([x, y], i) => (
      <rect
        key={x}
        x={x}
        y={y}
        width={7}
        height={9}
        rx={1.2}
        fill={i % 2 ? "#FFCF85" : "#FFB547"}
        opacity={i % 3 === 0 ? 0.6 : 0.95}
      />
    ))}
    <rect x="126" y="96" width="98" height="76" rx="4" fill="#FFCF85" />
    <ellipse cx="150" cy="166" rx="19" ry="4.5" fill="#E89A3C" />
    <g fill="#5A2E0A">
      <path d="M136 164c0-9 7-14 15-14s13 4 13 9-3 6-6 6h-19c-2 0-3-0.5-3-1Z" />
      <circle cx="162" cy="155" r="5.6" />
      <path d="M157.6 152.4l0.6-6 3.6 4ZM166.4 152.4l-0.6-6-3.6 4Z" />
    </g>
    <path
      d="M137 164c-4 0-6-2-5-5"
      stroke="#5A2E0A"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    <rect
      x="126"
      y="96"
      width="98"
      height="76"
      rx="4"
      fill="none"
      stroke="#0F1B3D"
      strokeWidth="4"
    />
    <path d="M175 96v76M126 134h98" stroke="#0F1B3D" strokeWidth="3" />
    <rect x="120" y="172" width="110" height="5" rx="1.5" fill="#1A2C5E" />
    <circle cx="175" cy="80" r="7" fill="#1A2C5E" />
  </svg>
);

const Countdown = ({ days, label }: { days: number; label: string }) => (
  <div className="flex flex-col rounded-2xl bg-[#1A2C5E] px-3.5 py-3 sm:px-[18px] sm:py-3.5">
    <span className="font-display text-[28px] leading-tight font-extrabold text-[#FFCF85] tabular-nums sm:text-[36px]">
      {days === 0 ? "¡Hoy!" : days === 1 ? "Mañana" : `${days} días`}
    </span>
    <span className="text-[13px] text-[#C5D0EC] sm:text-sm">{label}</span>
  </div>
);

export const HolidaySection = () => {
  const [phaseId, setPhaseId] = useState<PhaseId>("antes");
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  const done = parse(raw);

  if (!isHolidaySeason()) return null;

  const phase = phases.find((p) => p.id === phaseId) ?? phases[0];
  const keys = phase.items.map((_, i) => `${phase.id}-${i}`);
  const count = keys.filter((k) => done.includes(k)).length;
  const toChristmas = daysUntil(11, 24);
  const toNewYear = daysUntil(11, 31);

  const toggle = (key: string) =>
    save(done.includes(key) ? done.filter((k) => k !== key) : [...done, key]);

  return (
    <section
      id="fiestas"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-2 pb-8 sm:px-8 sm:pb-12"
    >
      <div className="grid overflow-hidden rounded-[28px] bg-[#0F1B3D] text-white sm:rounded-[32px] lg:grid-cols-2">
        <div className="flex flex-col">
          <div className="relative h-[190px] overflow-hidden bg-[#13234F] sm:h-[260px]">
            <Fireworks />
          </div>
          <div className="flex flex-col gap-4 px-5 pt-5 pb-2 sm:px-10 sm:pt-7 lg:pb-10">
            <span className="self-start rounded-full bg-[#FFB547]/15 px-3 py-1.5 text-xs font-bold text-[#FFCF85] sm:text-[13px]">
              Hasta el 6 de enero
            </span>
            <h2 className="font-display text-[30px] leading-none font-extrabold tracking-[-0.02em] sm:text-[52px] sm:tracking-[-0.03em]">
              Fiestas sin sustos
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed text-[#C5D0EC] sm:text-[17px]">
              Con la pirotecnia, muchas mascotas se asustan y escapan.
              Prepararlo hoy lleva diez minutos.
            </p>
            {(toChristmas >= 0 || toNewYear >= 0) && (
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
                {toChristmas >= 0 && (
                  <Countdown days={toChristmas} label="para Nochebuena" />
                )}
                {toNewYear >= 0 && (
                  <Countdown days={toNewYear} label="para Año Nuevo" />
                )}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 px-5 pt-4 pb-6 sm:px-10 sm:py-10">
          <div
            role="tablist"
            aria-label="Etapas"
            className="grid grid-cols-3 gap-1 rounded-[14px] bg-[#1A2C5E] p-1"
          >
            {phases.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === phase.id}
                onClick={() => setPhaseId(p.id)}
                className={`h-10 rounded-[10px] text-sm font-bold transition-colors ${
                  p.id === phase.id
                    ? "bg-white text-[#0F1B3D]"
                    : "text-[#C5D0EC] hover:text-white"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-[13px] text-[#C5D0EC] sm:text-sm">
            <span>{phase.hint}</span>
            <span className="font-bold text-[#FFCF85]">
              {count} de {keys.length} listos
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#1A2C5E]">
            <div
              className="h-full rounded-full bg-[#FFB547] transition-[width] duration-300"
              style={{ width: `${(count / keys.length) * 100}%` }}
            />
          </div>

          <ul className="flex flex-col gap-2">
            {phase.items.map((item, i) => {
              const key = keys[i];
              const checked = done.includes(key);
              return (
                <li key={key}>
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl p-3.5 transition-colors ${
                      checked
                        ? "bg-[#24396F]"
                        : "bg-[#1A2C5E] hover:bg-[#203466]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(key)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex size-[22px] shrink-0 items-center justify-center rounded-md border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-white ${
                        checked
                          ? "border-[#FFB547] bg-[#FFB547] text-[#0F1B3D]"
                          : "border-[#5E77B8]"
                      }`}
                    >
                      {checked && (
                        <Check className="size-3.5" strokeWidth={3.5} />
                      )}
                    </span>
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[15px] leading-snug font-bold">
                        {item.title}
                      </span>
                      <span className="text-[13px] leading-snug text-[#C5D0EC]">
                        {item.text}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:gap-2.5">
            <Link
              href="/report/create"
              className="flex h-[50px] items-center justify-center gap-2 rounded-[14px] bg-white text-[15px] font-bold text-[#0F1B3D] transition-transform active:scale-[0.98] sm:flex-1 sm:text-base"
            >
              <Megaphone className="size-[18px]" />
              Se escapó: publicar aviso
            </Link>
            <ShareButton
              text="Se vienen las fiestas: así cuidás a tu mascota de la pirotecnia."
              url={
                typeof window === "undefined"
                  ? "/#fiestas"
                  : `${window.location.origin}/#fiestas`
              }
              label="Compartir consejos"
              className="h-[50px] rounded-[14px] border-[1.5px] border-[#FFB547] bg-transparent text-[15px] font-bold text-[#FFCF85] hover:bg-[#FFB547]/10 sm:h-[50px] sm:flex-1 sm:text-base"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HolidaySection;
