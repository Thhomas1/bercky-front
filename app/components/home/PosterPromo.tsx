import Link from "next/link";
import { Printer, QrCode } from "lucide-react";

const steps = ["Elegí tu aviso", "Descargá el PDF", "Imprimilo y pegalo"];

export const PosterPromo = () => (
  <section className="mx-auto max-w-6xl px-5 pb-8 sm:px-8 sm:pb-14">
    <div className="border-input flex flex-col gap-5 rounded-[24px] border-[1.5px] p-5 sm:flex-row sm:items-center sm:gap-10 sm:rounded-[28px] sm:p-8">
      <div
        aria-hidden="true"
        className="flex w-[120px] shrink-0 flex-col items-center gap-2 self-center rounded-xl bg-white px-2.5 py-3 shadow-[0_10px_30px_rgba(15,27,61,0.12),0_0_0_1px_var(--border)] sm:w-[200px] sm:gap-2.5 sm:px-4 sm:py-5"
      >
        <span className="font-display text-lost text-sm font-black tracking-wide sm:text-2xl">
          SE BUSCA
        </span>
        <span className="bg-photo h-14 w-full rounded-md sm:h-24" />
        <span className="font-display text-foreground text-xs font-extrabold sm:text-lg">
          Toto
        </span>
        <QrCode
          className="text-foreground size-11 sm:size-20"
          strokeWidth={1.4}
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <h2 className="font-display text-foreground text-[23px] leading-tight font-extrabold tracking-[-0.015em] sm:text-[34px]">
          Imprimí el cartel de tu aviso
        </h2>
        <p className="text-muted-foreground max-w-xl text-[15px] leading-relaxed sm:text-[17px]">
          Se arma solo con la foto y los datos de tu aviso, más un QR que lleva
          directo a él. Pegalo en la veterinaria, la panadería o la parada del
          colectivo.
        </p>
        <ol className="text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 text-sm sm:text-[15px]">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span className="bg-brand-soft text-brand flex size-6 items-center justify-center rounded-full text-xs font-extrabold">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
        <Link
          href="/profile"
          className="bg-brand mt-1 flex h-12 items-center justify-center gap-2 self-stretch rounded-[14px] px-6 text-[15px] font-bold text-white transition-transform active:scale-[0.98] sm:self-start sm:text-base"
        >
          <Printer className="size-[18px]" />
          Armar cartel
        </Link>
      </div>
    </div>
  </section>
);

export default PosterPromo;
