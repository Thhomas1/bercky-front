import Link from "next/link";
import { PawPrint, Printer, QrCode } from "lucide-react";

export const PosterPromo = () => (
  <section className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 pt-4 pb-10 sm:flex-row sm:gap-14 sm:px-8 sm:pb-16">
    <div className="flex min-w-0 flex-1 flex-col gap-3.5 sm:gap-4">
      <h2 className="font-display text-foreground text-[30px] leading-[1.02] font-black tracking-[-0.03em] sm:text-5xl">
        Tu aviso, en un cartel con QR
      </h2>
      <p className="text-muted-foreground max-w-md text-[15px] leading-relaxed sm:text-[17px]">
        Se arma solo con la foto y los datos de tu aviso. Pegalo en la
        veterinaria, la panadería o la parada del colectivo.
      </p>
      <Link
        href="/profile"
        className="bg-brand-soft text-brand mt-1 flex h-12 items-center justify-center gap-2 self-stretch rounded-[14px] px-6 text-[15px] font-bold transition-transform active:scale-[0.98] sm:self-start sm:text-base"
      >
        <Printer className="size-[18px]" />
        Armar cartel
      </Link>
    </div>

    <div
      aria-hidden="true"
      className="bg-lost-soft flex w-full max-w-[240px] shrink-0 flex-col gap-2.5 rounded-[26px] p-2.5 sm:max-w-[320px]"
    >
      <span className="text-brand/30 flex aspect-square w-full items-center justify-center rounded-[18px] bg-white">
        <PawPrint className="size-14" strokeWidth={1.5} />
      </span>
      <span className="flex items-center justify-between gap-3 px-2 pb-2">
        <span className="flex flex-col">
          <span className="font-display text-foreground text-2xl font-extrabold">
            Jason
          </span>
          <span className="text-lost text-[13px] font-bold">Se busca</span>
        </span>
        <span className="border-foreground flex size-15 items-center justify-center rounded-lg border-[3px] bg-white">
          <QrCode className="text-foreground size-11" strokeWidth={1.6} />
        </span>
      </span>
    </div>
  </section>
);

export default PosterPromo;
