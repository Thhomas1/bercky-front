"use client";

import Link from "next/link";
import { motion } from "motion/react";

const DOG =
  "M12 5.6c1.6 0 3 .4 4.2 1.2.7-.6 1.6-.9 2.5-.8 1.7.4 2.7 2.6 2.2 5.2-.3 1.5-1.2 2.1-2 1.8.1 3.9-3 7-6.9 7s-7-3.1-6.9-7c-.8.3-1.7-.3-2-1.8-.5-2.6.5-4.8 2.2-5.2.9-.1 1.8.2 2.5.8 1.2-.8 2.6-1.2 4.2-1.2Z";
const CAT = "M5 3.5 9.2 7.4h5.6L19 3.5v9.3c0 4.1-3.1 7.2-7 7.2s-7-3.1-7-7.2Z";
const DOG_EYES: [number, number][] = [
  [9.4, 12],
  [14.6, 12],
];
const CAT_EYES: [number, number][] = [
  [9.3, 12.2],
  [14.7, 12.2],
];

const pets = [
  { d: DOG, eyes: DOG_EYES, color: "#DC2626", x: 860, y: 120, s: 5.2 },
  { d: CAT, eyes: CAT_EYES, color: "#16A34A", x: 1060, y: 260, s: 4.4 },
  { d: CAT, eyes: CAT_EYES, color: "#EAB308", x: 940, y: 400, s: 3.6 },
  { d: DOG, eyes: DOG_EYES, color: "#16A34A", x: 1180, y: 90, s: 3 },
];

type TitlesProps = {
  searching?: number;
  newToday?: number;
  returnedWeek?: number;
};

export const Titles = ({
  searching = 0,
  newToday = 0,
  returnedWeek = 0,
}: TitlesProps) => {
  return (
    <section className="bg-brand relative isolate overflow-hidden text-white">
      <svg
        viewBox="0 0 1400 600"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 -z-10 size-full"
        aria-hidden="true"
      >
        <g stroke="#fff" strokeOpacity="0.09" strokeWidth="14">
          <path d="M-100 260 1500 -200M-100 460 1500 0M-100 660 1500 200M-100 860 1500 400" />
          <path d="M120 -50 360 900M420 -50 660 900M720 -50 960 900M1020 -50 1260 900M1320 -50 1560 900" />
        </g>
        <path
          d="M-100 700 1500 220"
          stroke="#fff"
          strokeOpacity="0.22"
          strokeWidth="6"
          strokeDasharray="20 12"
        />
        <g className="hidden sm:inline">
          {pets.map((pet) => (
            <g
              key={`${pet.x}-${pet.y}`}
              transform={`translate(${pet.x} ${pet.y}) scale(${pet.s})`}
            >
              <path
                d={pet.d}
                fill={pet.color}
                stroke="#fff"
                strokeWidth="1.6"
                strokeLinejoin="round"
                paintOrder="stroke"
              />
              {pet.eyes.map(([cx, cy]) => (
                <circle key={cx} cx={cx} cy={cy} r="1.25" fill="#fff" />
              ))}
            </g>
          ))}
        </g>
      </svg>

      <svg
        viewBox="0 0 100 64"
        className="absolute top-9 right-4 -z-10 w-[104px] sm:hidden"
        aria-hidden="true"
      >
        {[pets[0], { ...pets[1], x: 0, y: 0 }].map((pet, i) => (
          <g
            key={pet.color + i}
            transform={`translate(${i ? 52 : 2} ${i ? 14 : 2}) scale(${i ? 1.9 : 2.3})`}
          >
            <path
              d={pet.d}
              fill={pet.color}
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinejoin="round"
              paintOrder="stroke"
            />
            {pet.eyes.map(([cx, cy]) => (
              <circle key={cx} cx={cx} cy={cy} r="1.25" fill="#fff" />
            ))}
          </g>
        ))}
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mx-auto flex max-w-6xl flex-col gap-5 px-5 pt-10 pb-12 sm:gap-6 sm:px-8 sm:pt-20 sm:pb-24"
      >
        <h1 className="font-display max-w-[680px] text-[42px] leading-[0.98] font-black tracking-[-0.035em] text-balance sm:text-7xl">
          Entre Vecinos, vuelven a <span className="text-[#FFCF85]">casa</span>
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-[#C5D0EC] sm:text-lg">
          Si perdiste a tu mascota o viste una suelta, avisale a los vecinos en
          un minuto.
        </p>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:gap-3">
          <Link
            href="/report/create?estado=perdido"
            className="font-display text-brand flex h-14 items-center justify-center rounded-2xl bg-white px-6 text-lg font-extrabold transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            Perdí a mi mascota
          </Link>
          <Link
            href="/report/create?estado=encontrado"
            className="font-display flex h-14 items-center justify-center rounded-2xl border-[1.5px] border-white/35 bg-white/12 px-6 text-lg font-extrabold transition-colors duration-150 hover:bg-white/20 active:scale-[0.98]"
          >
            Encontré o vi uno
          </Link>
        </div>
        {(searching > 0 || newToday > 0 || returnedWeek > 0) && (
          <div className="flex flex-wrap gap-x-6 gap-y-1 pt-1">
            {searching > 0 && (
              <span className="flex items-baseline gap-2">
                <span className="font-display text-[32px] font-black tabular-nums">
                  {searching}
                </span>
                <span className="text-[#C5D0EC]">buscando hogar</span>
              </span>
            )}
            {newToday > 0 && (
              <span className="flex items-baseline gap-2">
                <span className="font-display text-[32px] font-black tabular-nums">
                  {newToday}
                </span>
                <span className="text-[#C5D0EC]">
                  {newToday === 1 ? "aviso nuevo hoy" : "avisos nuevos hoy"}
                </span>
              </span>
            )}
            {returnedWeek > 0 && (
              <span className="flex items-baseline gap-2">
                <span className="font-display text-[32px] font-black text-[#FFCF85] tabular-nums">
                  {returnedWeek}
                </span>
                <span className="text-[#C5D0EC]">
                  {returnedWeek === 1
                    ? "volvió a casa esta semana"
                    : "volvieron a casa esta semana"}
                </span>
              </span>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default Titles;
