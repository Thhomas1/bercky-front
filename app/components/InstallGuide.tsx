"use client";

import { useId, useState, useSyncExternalStore, type ReactNode } from "react";

type Platform = "ios" | "android";

const BRAND = "#1E3A8A";
const SOFT = "#E8EDFA";
const LINE = "#D5DCEB";
const MUTED = "#9AA6C2";

const detect = (): Platform => {
  const ua = navigator.userAgent;
  const ios =
    /iPhone|iPad|iPod/.test(ua) ||
    (ua.includes("Macintosh") && navigator.maxTouchPoints > 1);
  return ios ? "ios" : "android";
};
const noSubscribe = () => () => {};

const Phone = ({ children }: { children: ReactNode }) => {
  const clip = useId();
  return (
    <svg
      viewBox="0 0 120 220"
      className="h-auto w-full max-w-[150px]"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clip}>
          <rect x="3" y="3" width="114" height="214" rx="20" />
        </clipPath>
      </defs>
      <rect x="3" y="3" width="114" height="214" rx="20" fill="#fff" />
      <g clipPath={`url(#${clip})`}>{children}</g>
      <rect x="44" y="9" width="32" height="7" rx="3.5" fill={LINE} />
      <rect
        x="3"
        y="3"
        width="114"
        height="214"
        rx="20"
        fill="none"
        stroke={LINE}
        strokeWidth="2"
      />
    </svg>
  );
};

const Page = () => (
  <g>
    <text x="14" y="40" fontSize="11" fontWeight="800" fill={BRAND}>
      Bercky
    </text>
    <rect x="14" y="50" width="92" height="8" rx="4" fill={SOFT} />
    <rect x="14" y="64" width="44" height="44" rx="8" fill={SOFT} />
    <rect x="62" y="64" width="44" height="44" rx="8" fill={SOFT} />
    <rect x="14" y="114" width="44" height="44" rx="8" fill={SOFT} />
    <rect x="62" y="114" width="44" height="44" rx="8" fill={SOFT} />
  </g>
);

const Ring = ({ cx, cy, r = 11 }: { cx: number; cy: number; r?: number }) => (
  <circle cx={cx} cy={cy} r={r} fill="none" stroke={BRAND} strokeWidth="2.5" />
);

const Mark = ({
  x,
  y,
  w,
  h,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
}) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={h / 2}
    fill="none"
    stroke={BRAND}
    strokeWidth="2.5"
  />
);

const AppIcon = ({ x, y, size }: { x: number; y: number; size: number }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={size}
      height={size}
      rx={size * 0.24}
      fill={BRAND}
    />
    <text
      x={x + size / 2}
      y={y + size * 0.7}
      fontSize={size * 0.6}
      fontWeight="800"
      fill="#fff"
      textAnchor="middle"
    >
      B
    </text>
  </g>
);

const ShareIcon = ({
  x,
  y,
  color,
}: {
  x: number;
  y: number;
  color: string;
}) => (
  <g
    fill="none"
    stroke={color}
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={`M${x - 4} ${y - 1}h-2v8h12v-8h-2`} />
    <path d={`M${x} ${y + 3}v-10M${x - 3} ${y - 4}l3-3 3 3`} />
  </g>
);

const iosSteps = [
  {
    title: "Tocá Compartir",
    text: "En Safari, el cuadrado con la flecha. Si no lo ves, tocá ··· primero.",
    art: (
      <Phone>
        <Page />
        <rect x="3" y="178" width="114" height="39" fill="#F4F6FB" />
        <circle cx="26" cy="194" r="2" fill={MUTED} />
        <circle cx="94" cy="194" r="2" fill={MUTED} />
        <ShareIcon x={60} y={195} color={BRAND} />
        <Ring cx={60} cy={194} r={13} />
      </Phone>
    ),
  },
  {
    title: "Agregar a inicio",
    text: "Bajá en el menú y tocá “Agregar a inicio”.",
    art: (
      <Phone>
        <Page />
        <rect x="3" y="92" width="114" height="125" rx="16" fill="#F4F6FB" />
        <rect x="14" y="104" width="92" height="18" rx="6" fill="#fff" />
        <rect x="14" y="126" width="92" height="18" rx="6" fill="#fff" />
        <rect
          x="14"
          y="148"
          width="92"
          height="22"
          rx="6"
          fill={SOFT}
          stroke={BRAND}
          strokeWidth="2"
        />
        <rect
          x="21"
          y="153"
          width="12"
          height="12"
          rx="3"
          fill="none"
          stroke={BRAND}
          strokeWidth="1.6"
        />
        <path
          d="M27 156v6M24 159h6"
          stroke={BRAND}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <text x="38" y="163" fontSize="8.5" fontWeight="700" fill={BRAND}>
          Agregar a inicio
        </text>
        <rect x="14" y="174" width="92" height="18" rx="6" fill="#fff" />
      </Phone>
    ),
  },
  {
    title: "Tocá “Agregar”",
    text: "Arriba a la derecha. Bercky queda en tu pantalla como una app.",
    art: (
      <Phone>
        <text x="14" y="36" fontSize="8" fill={MUTED}>
          Cancelar
        </text>
        <text
          x="106"
          y="36"
          fontSize="8.5"
          fontWeight="700"
          fill={BRAND}
          textAnchor="end"
        >
          Agregar
        </text>
        <Mark x={68} y={23} w={46} h={18} />
        <rect x="14" y="50" width="92" height="40" rx="8" fill="#F4F6FB" />
        <AppIcon x={21} y={57} size={26} />
        <text x="54" y="70" fontSize="9" fontWeight="700" fill={BRAND}>
          Bercky
        </text>
        <rect x="54" y="75" width="40" height="5" rx="2.5" fill={LINE} />
      </Phone>
    ),
  },
];

const androidSteps = [
  {
    title: "Abrí el menú ⋮",
    text: "En Chrome, los tres puntitos arriba a la derecha.",
    art: (
      <Phone>
        <rect x="10" y="22" width="84" height="14" rx="7" fill="#F4F6FB" />
        <text x="18" y="32" fontSize="7" fill={MUTED}>
          bercky.com
        </text>
        <circle cx="105" cy="25" r="1.6" fill={BRAND} />
        <circle cx="105" cy="29" r="1.6" fill={BRAND} />
        <circle cx="105" cy="33" r="1.6" fill={BRAND} />
        <Ring cx={105} cy={29} r={9} />
        <g transform="translate(0 10)">
          <Page />
        </g>
      </Phone>
    ),
  },
  {
    title: "Instalar app",
    text: "Tocá “Instalar app” o “Agregar a pantalla de inicio”.",
    art: (
      <Phone>
        <g transform="translate(0 10)">
          <Page />
        </g>
        <rect
          x="40"
          y="24"
          width="72"
          height="104"
          rx="8"
          fill="#fff"
          stroke={LINE}
          strokeWidth="1.5"
        />
        <rect x="48" y="34" width="50" height="6" rx="3" fill={LINE} />
        <rect x="48" y="48" width="44" height="6" rx="3" fill={LINE} />
        <rect
          x="44"
          y="60"
          width="64"
          height="20"
          rx="6"
          fill={SOFT}
          stroke={BRAND}
          strokeWidth="2"
        />
        <text
          x="76"
          y="73"
          fontSize="8"
          fontWeight="700"
          fill={BRAND}
          textAnchor="middle"
        >
          Instalar app
        </text>
        <rect x="48" y="90" width="48" height="6" rx="3" fill={LINE} />
        <rect x="48" y="104" width="38" height="6" rx="3" fill={LINE} />
      </Phone>
    ),
  },
  {
    title: "Confirmá",
    text: "Tocá “Instalar”. La vas a encontrar junto a tus otras apps.",
    art: (
      <Phone>
        <g transform="translate(0 10)">
          <Page />
        </g>
        <rect
          x="3"
          y="3"
          width="114"
          height="214"
          rx="20"
          fill="#0F1B3D"
          opacity="0.35"
        />
        <rect x="14" y="72" width="92" height="76" rx="12" fill="#fff" />
        <AppIcon x={47} y={80} size={26} />
        <text
          x="60"
          y="120"
          fontSize="8.5"
          fontWeight="700"
          fill={BRAND}
          textAnchor="middle"
        >
          ¿Instalar Bercky?
        </text>
        <rect x="62" y="127" width="36" height="14" rx="7" fill={BRAND} />
        <text
          x="80"
          y="137"
          fontSize="7"
          fontWeight="700"
          fill="#fff"
          textAnchor="middle"
        >
          Instalar
        </text>
        <Mark x={58} y={123} w={44} h={22} />
      </Phone>
    ),
  },
];

const tabs: { id: Platform; label: string }[] = [
  { id: "ios", label: "iPhone" },
  { id: "android", label: "Android" },
];

export const InstallGuide = () => {
  const detected = useSyncExternalStore(noSubscribe, detect, () => "android");
  const [picked, setPicked] = useState<Platform | null>(null);
  const platform = picked ?? detected;
  const steps = platform === "ios" ? iosSteps : androidSteps;

  return (
    <div className="flex flex-col gap-4">
      <div
        role="tablist"
        aria-label="Tu celular"
        className="bg-muted grid max-w-[260px] grid-cols-2 gap-1 rounded-xl p-1"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`install-tab-${t.id}`}
            aria-controls="install-panel"
            aria-selected={t.id === platform}
            onClick={() => setPicked(t.id)}
            className={`h-9 rounded-lg text-sm font-bold transition-colors ${
              t.id === platform
                ? "text-brand bg-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ol
        id="install-panel"
        role="tabpanel"
        aria-labelledby={`install-tab-${platform}`}
        className="grid grid-cols-3 gap-2.5 sm:gap-4"
      >
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="flex min-w-0 flex-col items-center gap-2 text-center"
          >
            {step.art}
            <span className="bg-brand flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white">
              {i + 1}
            </span>
            <span className="text-foreground -mt-1 text-[13px] leading-tight font-bold sm:text-sm">
              {step.title}
            </span>
            <span className="text-muted-foreground text-xs leading-snug sm:text-[13px]">
              {step.text}
            </span>
          </li>
        ))}
      </ol>

      <p className="text-muted-foreground text-[13px] leading-snug sm:text-sm">
        Si entraste desde Instagram, WhatsApp o Facebook, primero abrí la página
        en {platform === "ios" ? "Safari" : "Chrome"}: desde esos navegadores no
        se puede instalar.
      </p>
    </div>
  );
};

export default InstallGuide;
