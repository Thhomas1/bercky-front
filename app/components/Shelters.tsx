"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, HeartHandshake } from "lucide-react";

const JOIN_MAIL =
  "mailto:thomasromero0921@gmail.com?subject=" +
  encodeURIComponent("Quiero sumar mi refugio a Bercky");

const ways = ["Donaciones", "Alimento", "Hogar de tránsito"];

const shelters = [
  {
    id: 1,
    name: "Adopciones Quilmes",
    logo: "/images/refugioQuilmes.jpg",
    instagram: "https://www.instagram.com/adopcionesquilmes/?hl=es-la",
  },
  {
    id: 2,
    name: "Ser Animal",
    logo: "/images/serAnimal.jpg",
    instagram: "https://www.instagram.com/ser.animal/?hl=es",
  },
  {
    id: 3,
    name: "Juntos x las patitas",
    logo: "/images/juntosxlaspatitas.jpg",
    contain: true,
    instagram: "https://www.instagram.com/_juntosxlaspatitas",
  },
];

export const Shelters = () => {
  return (
    <section
      id="refugios"
      className="mx-auto max-w-6xl scroll-mt-8 px-5 pb-8 sm:px-8 sm:pb-16"
    >
      <div className="bg-brand flex flex-wrap items-center gap-6 rounded-3xl p-5 text-white sm:gap-8 sm:rounded-[28px] sm:p-10">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3">
          <h2 className="font-display text-[25px] font-extrabold tracking-[-0.015em] sm:text-[34px]">
            Refugios de Bernal
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-white/80 sm:text-[17px]">
            Rescatan, curan y buscan hogar. Podés ayudar con:
          </p>
          <ul className="flex flex-wrap gap-2">
            {ways.map((way) => (
              <li
                key={way}
                className="rounded-full bg-white/12 px-3 py-1.5 text-[13px] font-semibold sm:text-sm"
              >
                {way}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid min-w-0 flex-[1.4_1_340px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5">
          {shelters.map((shelter) => (
            <Link
              key={shelter.id}
              href={shelter.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground group flex flex-col gap-2.5 rounded-[18px] bg-white p-3 transition-transform duration-150 hover:-translate-y-0.5 sm:p-3.5"
            >
              <div className="bg-photo relative aspect-4/3 overflow-hidden rounded-xl">
                <Image
                  src={shelter.logo}
                  alt={shelter.name}
                  fill
                  sizes="(min-width: 640px) 240px, 45vw"
                  className={`${shelter.contain ? "bg-white object-contain p-1" : "object-cover"} transition-transform duration-300 group-hover:scale-[1.03]`}
                />
              </div>
              <span className="font-display text-base leading-tight font-bold sm:text-lg">
                {shelter.name}
              </span>
              <span className="text-brand mt-auto flex items-center gap-1 text-[13px] font-semibold whitespace-nowrap sm:text-sm lg:text-[13px]">
                Ver en Instagram
                <ArrowUpRight className="size-3.5" strokeWidth={2.4} />
              </span>
            </Link>
          ))}
          <a
            href={JOIN_MAIL}
            className="col-span-1 flex flex-col items-start gap-3 rounded-[18px] border-[1.5px] border-dashed border-white/50 p-3.5 transition-colors hover:border-white hover:bg-white/8 sm:col-span-3 sm:flex-row sm:items-center sm:p-4"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15">
              <HeartHandshake className="size-5" strokeWidth={2} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-display text-base leading-tight font-bold sm:text-lg">
                ¿Tenés un refugio o rescatás en Bernal?
              </span>
              <span className="text-[13px] text-white/75 sm:text-sm">
                Escribinos y te sumamos acá.
              </span>
            </span>
            <ArrowUpRight
              className="hidden size-5 shrink-0 sm:block"
              strokeWidth={2.2}
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Shelters;
