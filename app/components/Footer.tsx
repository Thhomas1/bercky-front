"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand w-full overflow-hidden text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 pt-7 pb-28 sm:px-8 sm:pt-10 sm:pb-10">
        <div className="flex flex-wrap justify-between gap-5 text-[15px]">
          <nav className="flex flex-wrap gap-5 font-semibold sm:gap-6">
            <Link href="/report" className="hover:underline">
              Reportes
            </Link>
            <Link href="/report/create" className="hover:underline">
              Publicar aviso
            </Link>
            <a
              href="mailto:thomasromero0921@gmail.com"
              className="hover:underline"
            >
              Contacto
            </a>
          </nav>
          <p className="text-white/80">
            Hecho en Bernal, gratis y entre vecinos.
          </p>
        </div>
        <span
          aria-hidden="true"
          className="font-display text-[26vw] leading-[0.95] font-black tracking-[-0.05em] sm:text-[min(18vw,220px)]"
        >
          Bercky
        </span>
      </div>
    </footer>
  );
}
