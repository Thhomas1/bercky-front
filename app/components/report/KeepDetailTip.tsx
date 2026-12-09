import { Lock } from "lucide-react";

export const KeepDetailTip = () => (
  <div className="bg-brand-soft flex items-start gap-3 rounded-[18px] px-4 py-3.5">
    <Lock className="text-brand mt-0.5 size-5 shrink-0" strokeWidth={2} />
    <div className="flex flex-col gap-1">
      <span className="font-display text-brand text-lg font-bold">
        Guardate un detalle
      </span>
      <p className="text-muted-foreground text-[15px] leading-snug">
        No publiques todo. Si tiene una mancha, una cicatriz o algo en el
        collar, dejalo afuera. Cuando alguien diga que es suyo, preguntale eso.
      </p>
    </div>
  </div>
);

export default KeepDetailTip;
