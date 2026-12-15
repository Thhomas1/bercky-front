import { Check, Eye, Heart, House, Megaphone, Sparkles } from "lucide-react";
import { Status } from "@/types/enums";
import { statusOptions } from "./publish";
import { StepIntro } from "./StepIntro";

const icons = {
  [Status.Perdido]: Megaphone,
  [Status.Transito]: House,
  [Status.Encontrado]: Heart,
  [Status.Visto]: Eye,
};

export const StepStatus = ({
  value,
  onChange,
}: {
  value: Status;
  onChange: (value: Status) => void;
}) => (
  <>
    <StepIntro
      title="¿Qué pasó?"
      text="Elegí la opción que mejor te describe. Después la podés cambiar."
    />
    <div
      role="radiogroup"
      aria-label="Situación"
      className="flex flex-col gap-2.5"
    >
      {statusOptions.map((option) => {
        const Icon = icons[option.value];
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={`flex items-center gap-3.5 rounded-[18px] p-4 text-left transition-colors ${
              active
                ? "border-brand bg-brand-soft border-2"
                : "border-input hover:bg-muted border-[1.5px] bg-white"
            }`}
          >
            <span
              className={`flex size-12 shrink-0 items-center justify-center rounded-[14px] ${
                active ? "bg-brand text-white" : "bg-brand-soft text-brand"
              }`}
            >
              <Icon className="size-6" strokeWidth={2} />
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="font-display text-foreground text-lg leading-tight font-bold">
                {option.title}
              </span>
              <span className="text-muted-foreground text-sm">
                {option.text}
              </span>
            </span>
            <span
              className={`flex size-6 shrink-0 items-center justify-center rounded-full ${
                active ? "bg-brand text-white" : "border-input border-2"
              }`}
            >
              {active && <Check className="size-3.5" strokeWidth={3} />}
            </span>
          </button>
        );
      })}
    </div>
  </>
);

export default StepStatus;
