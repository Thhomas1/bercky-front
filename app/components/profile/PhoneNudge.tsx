import { Phone } from "lucide-react";

export const PhoneNudge = ({ onAdd }: { onAdd: () => void }) => (
  <section className="bg-brand-soft flex items-start gap-3 rounded-[18px] px-4 py-3.5">
    <Phone className="text-brand mt-0.5 size-5 shrink-0" strokeWidth={2} />
    <div className="flex flex-col gap-1.5">
      <span className="font-display text-brand text-lg font-bold">
        Sumá tu teléfono
      </span>
      <p className="text-muted-foreground text-sm leading-snug">
        Así te pueden avisar si ven a tu mascota. Solo lo ven vecinos con cuenta
        que te contactan por un reporte.
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="text-brand self-start text-[15px] font-bold hover:underline"
      >
        Agregar teléfono
      </button>
    </div>
  </section>
);

export default PhoneNudge;
