import Link from "next/link";
import { CircleCheck, Printer } from "lucide-react";
import { Status } from "@/types/enums";
import { ShareButton } from "@/components/report/ShareButton";
import { reportUrl } from "@/lib/report";

const tips: Record<Status, string[]> = {
  [Status.Perdido]: [
    "Recorré 10 cuadras llamándolo por su nombre.",
    "Avisá a refugios y veterinarias del barrio.",
    "Dejá agua y algo con tu olor en la puerta.",
  ],
  [Status.Transito]: [
    "Llevalo a una veterinaria para ver si tiene chip.",
    "Revisá los avisos de perdidos cerca tuyo.",
    "Pedí que te muestren una foto de antes al reclamarlo.",
  ],
  [Status.Visto]: [
    "Si lo volvés a ver, sumá un avistamiento.",
    "Revisá los avisos de perdidos cerca tuyo.",
    "Si se deja, revisale el collar o la chapita.",
  ],
  [Status.Encontrado]: [
    "Gracias por avisarle al barrio.",
    "Si podés, contá cómo volvió a casa.",
  ],
};

export const PublishDone = ({
  id,
  status,
  title,
}: {
  id: number;
  status: Status;
  title: string;
}) => (
  <div className="mx-auto flex w-full max-w-md flex-col gap-6 px-5 pt-10 pb-28 sm:pt-16">
    <div className="flex flex-col items-center gap-3.5 text-center">
      <span className="bg-found-soft text-found flex size-[84px] items-center justify-center rounded-full">
        <CircleCheck className="size-11" strokeWidth={2.2} />
      </span>
      <h1 className="font-display text-foreground text-[32px] leading-[1.05] font-extrabold tracking-[-0.02em]">
        Tu aviso ya está en el barrio
      </h1>
      <p className="text-muted-foreground text-base leading-relaxed">
        Las primeras horas son las más importantes. Hacé que lo vea la mayor
        cantidad de vecinos.
      </p>
    </div>
    <div className="flex flex-col gap-2.5">
      <ShareButton
        text={`Ayudame a difundir: ${title} en Bernal.`}
        url={reportUrl(id)}
        label="Compartir en WhatsApp"
        className="bg-brand font-display hover:bg-brand/90 h-14 rounded-2xl text-[19px] font-bold text-white sm:h-14 sm:text-[19px]"
      />
      <Link
        href={`/cartel/${id}`}
        className="bg-brand-soft text-brand flex h-[52px] items-center justify-center gap-2 rounded-2xl text-base font-bold"
      >
        <Printer className="size-[18px]" />
        Imprimir cartel con QR
      </Link>
      <Link
        href={`/report/${id}`}
        className="text-brand flex h-12 items-center justify-center text-base font-semibold"
      >
        Ver mi aviso
      </Link>
    </div>
    <div className="flex flex-col gap-2.5 rounded-[18px] border p-4">
      <span className="text-foreground text-[15px] font-bold">
        Mientras tanto
      </span>
      <ol className="text-muted-foreground flex list-decimal flex-col gap-1.5 pl-5 text-sm leading-relaxed">
        {tips[status].map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ol>
    </div>
  </div>
);

export default PublishDone;
