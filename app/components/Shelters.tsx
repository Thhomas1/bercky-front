"use client";

import Image from "next/image";
import Link from "next/link";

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
            Rescatan, curan y buscan hogar. Podés ayudar con donaciones,
            alimento o siendo hogar de tránsito.
          </p>
        </div>
        <div className="grid min-w-0 flex-[1_1_340px] grid-cols-2 gap-3 sm:gap-3.5">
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
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <span className="font-display text-base leading-tight font-bold sm:text-lg">
                {shelter.name}
              </span>
              <span className="text-muted-foreground text-[13px] sm:text-sm">
                Ver en Instagram
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Shelters;
