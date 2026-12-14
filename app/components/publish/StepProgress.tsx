import { ArrowLeft, Check } from "lucide-react";
import { steps } from "./publish";

export const StepProgress = ({
  step,
  onBack,
}: {
  step: number;
  onBack: () => void;
}) => (
  <div className="flex flex-col gap-3 lg:hidden">
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onBack}
        aria-label={step === 0 ? "Salir" : "Paso anterior"}
        className="text-brand -ml-2 flex size-10 items-center justify-center rounded-xl"
      >
        <ArrowLeft className="size-[22px]" strokeWidth={2.2} />
      </button>
      <span className="text-foreground flex-1 text-base font-bold">
        Publicar aviso
      </span>
      <span className="text-muted-foreground text-[13px] font-semibold">
        Paso {step + 1} de {steps.length}
      </span>
    </div>
    <div className="flex gap-1.5" aria-hidden="true">
      {steps.map((s, i) => (
        <span
          key={s.id}
          className={`h-[5px] flex-1 rounded-full transition-colors ${
            i <= step ? "bg-brand" : "bg-[#DCE4F5]"
          }`}
        />
      ))}
    </div>
  </div>
);

export const StepNav = ({
  step,
  maxStep,
  onGo,
}: {
  step: number;
  maxStep: number;
  onGo: (step: number) => void;
}) => (
  <nav aria-label="Pasos" className="hidden flex-col gap-2.5 lg:flex">
    <span className="text-muted-foreground px-3 text-[13px] font-bold tracking-wide">
      PUBLICAR AVISO
    </span>
    <ol className="flex flex-col gap-1">
      {steps.map((s, i) => {
        const done = i < step;
        const current = i === step;
        return (
          <li key={s.id}>
            <button
              type="button"
              disabled={i > maxStep}
              onClick={() => onGo(i)}
              aria-current={current ? "step" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors disabled:cursor-default ${
                current ? "bg-brand-soft" : "hover:bg-muted"
              }`}
            >
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-extrabold ${
                  done
                    ? "bg-found text-white"
                    : current
                      ? "bg-brand text-white"
                      : "border-input text-muted-foreground border-2"
                }`}
              >
                {done ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
              </span>
              <span
                className={`text-[15px] ${current ? "text-foreground font-bold" : i > maxStep ? "text-muted-foreground font-semibold" : "text-foreground font-semibold"}`}
              >
                {s.label}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  </nav>
);
