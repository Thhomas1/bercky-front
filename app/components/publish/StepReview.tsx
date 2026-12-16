import { Lock, Pencil } from "lucide-react";
import {
  statusOptions,
  sizeOptions,
  whenLabel,
  type PublishValues,
} from "./publish";
import { StepIntro } from "./StepIntro";
import { PublishPreview } from "./PublishPreview";

interface StepReviewProps {
  values: PublishValues;
  photo: string | null;
  error?: string;
  onEdit: (step: number) => void;
}

export const StepReview = ({
  values,
  photo,
  error,
  onEdit,
}: StepReviewProps) => {
  const size = sizeOptions.find((s) => s.value === values.animal_size)?.label;
  const rows = [
    {
      step: 0,
      label: "Que paso",
      value: statusOptions.find((o) => o.value === values.status)?.title,
    },
    { step: 1, label: "Foto", value: photo ? "1 foto" : "Sin foto" },
    {
      step: 2,
      label: "Dónde y cuándo",
      value: [values.spotted.trim(), whenLabel(values.when)]
        .filter(Boolean)
        .join(" · "),
    },
    {
      step: 3,
      label: "Sobre él/ella",
      value: [
        values.animal_type,
        size?.toLowerCase(),
        values.animal_breed.trim(),
      ]
        .filter(Boolean)
        .join(", "),
    },
  ];

  return (
    <>
      <StepIntro
        title="Revisá y publicá"
        text="Así lo van a ver los vecinos."
      />
      <PublishPreview values={values} photo={photo} compact />
      <div className="flex flex-col overflow-hidden rounded-[18px] border">
        {rows.map((row) => (
          <div
            key={row.step}
            className="flex items-center gap-3 border-t px-4 py-3 first:border-t-0"
          >
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-muted-foreground text-[13px]">
                {row.label}
              </span>
              <span className="text-foreground truncate text-[15px] font-semibold first-letter:uppercase">
                {row.value}
              </span>
            </span>
            <button
              type="button"
              onClick={() => onEdit(row.step)}
              className="text-brand flex items-center gap-1 text-sm font-semibold"
            >
              <Pencil className="size-3.5" strokeWidth={2.2} />
              Editar
            </button>
          </div>
        ))}
      </div>
      <div className="bg-muted text-muted-foreground flex items-start gap-2.5 rounded-2xl px-4 py-3.5 text-sm leading-relaxed">
        <Lock className="text-brand mt-0.5 size-[18px] shrink-0" />
        Tu teléfono solo lo ven vecinos con cuenta en Bercky. Nunca aparece en
        el cartel.
      </div>
      {error && (
        <p
          role="alert"
          className="bg-lost-soft text-lost rounded-xl px-4 py-3 text-sm font-semibold"
        >
          {error}
        </p>
      )}
    </>
  );
};

export default StepReview;
