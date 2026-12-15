import { Phone } from "lucide-react";

export const PhoneNudge = ({ onAdd }: { onAdd: () => void }) => (
  <section className="flex items-start gap-3 rounded-[20px] bg-[#FEF9E7] p-4">
    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FDEFC0]">
      <Phone className="size-[18px] text-[#8A6100]" strokeWidth={2} />
    </span>
    <div className="flex flex-col gap-1">
      <span className="text-[15px] font-bold text-[#5C4300]">
        Sumá tu teléfono
      </span>
      <p className="text-sm leading-snug text-[#7A6230]">
        Va a aparecer en tus reportes para que te puedan avisar si ven a tu
        mascota.
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="mt-1.5 self-start rounded-[10px] bg-white px-3.5 py-2 text-sm font-bold text-[#5C4300]"
      >
        Agregar teléfono
      </button>
    </div>
  </section>
);

export default PhoneNudge;
