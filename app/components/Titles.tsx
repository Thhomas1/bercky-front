"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Eye, Megaphone } from "lucide-react";

export const Titles = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-5 pt-6 pb-5 sm:gap-12 sm:px-8 sm:pt-16 sm:pb-12"
    >
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-3.5 sm:gap-4">
        <h1 className="font-display text-foreground text-4xl leading-[1.05] font-extrabold tracking-[-0.025em] text-balance sm:text-6xl">
          Animales que buscan volver a casa en Bernal
        </h1>
        <p className="text-muted-foreground max-w-xl text-base leading-relaxed sm:text-lg">
          Si perdiste a tu mascota o viste una suelta, avisale al barrio en un
          minuto.
        </p>
      </div>

      <div className="grid min-w-0 flex-[1_1_360px] grid-cols-2 gap-2.5 sm:gap-3">
        <Link
          href="/report/create"
          className="bg-brand flex min-h-30 flex-col justify-between gap-5 rounded-[20px] p-4 text-white transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] sm:min-h-40 sm:p-5"
        >
          <Megaphone className="size-6 sm:size-7" strokeWidth={2} />
          <span className="flex flex-col gap-0.5">
            <span className="font-display text-lg leading-tight font-bold sm:text-[22px]">
              Perdí a mi mascota
            </span>
            <span className="text-sm opacity-85">Publicá el aviso</span>
          </span>
        </Link>
        <Link
          href="/report/create"
          className="bg-brand-soft text-brand flex min-h-30 flex-col justify-between gap-5 rounded-[20px] p-4 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] sm:min-h-40 sm:p-5"
        >
          <Eye className="size-6 sm:size-7" strokeWidth={2} />
          <span className="flex flex-col gap-0.5">
            <span className="font-display text-lg leading-tight font-bold sm:text-[22px]">
              Encontré o vi uno
            </span>
            <span className="text-muted-foreground text-sm">Avisá dónde</span>
          </span>
        </Link>
      </div>
    </motion.section>
  );
};

export default Titles;
