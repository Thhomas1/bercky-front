"use client";

import { PartyPopper } from "lucide-react";
import { isHolidaySeason } from "@/lib/season";

export const SeasonBanner = () => {
  if (!isHolidaySeason()) return null;

  return (
    <a href="#fiestas" className="block bg-[#FFF4E5] text-[#7A3E00]">
      <span className="mx-auto flex max-w-6xl items-center gap-2.5 px-5 py-2.5 text-sm leading-snug sm:px-8 sm:text-[15px]">
        <PartyPopper className="size-5 shrink-0" strokeWidth={2} />
        <span>
          <strong className="font-bold">Se vienen las fiestas.</strong> Es
          cuando más mascotas se escapan. Mirá cómo cuidarlas.
        </span>
      </span>
    </a>
  );
};

export default SeasonBanner;
