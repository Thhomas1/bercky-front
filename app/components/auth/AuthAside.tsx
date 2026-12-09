import { MapPin } from "lucide-react";
import { EsandiScene } from "./EsandiScene";

export function AuthAside() {
  return (
    <div className="bg-brand-soft relative hidden w-1/2 overflow-hidden md:flex md:flex-col">
      <div className="relative z-10 px-12 pt-16 lg:px-16 lg:pt-20">
        <span className="text-brand inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-sm font-medium">
          <MapPin className="size-4" />
          Bernal, Quilmes
        </span>
        <p className="font-display text-brand mt-5 max-w-md text-4xl leading-[1.05] font-extrabold tracking-[-0.02em] lg:text-5xl">
          Entre vecinos, cada mascota vuelve a casa.
        </p>
      </div>
      <EsandiScene className="absolute inset-0" />
    </div>
  );
}
