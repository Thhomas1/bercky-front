import { Plus } from "lucide-react";
import { Status } from "@/types/enums";
import type { AnimalType, Size } from "@/types/enums";
import { KeepDetailTip } from "@/components/report/KeepDetailTip";
import {
  ageOptions,
  quickDetails,
  sizeOptions,
  typeOptions,
  type Age,
  type PublishErrors,
  type PublishValues,
} from "./publish";
import { StepIntro } from "./StepIntro";
import { TextField } from "./TextField";
import { ChoiceChips } from "./ChoiceChips";

interface StepAnimalProps {
  values: PublishValues;
  errors: PublishErrors;
  onChange: <K extends keyof PublishValues>(
    key: K,
    value: PublishValues[K],
  ) => void;
}

export const StepAnimal = ({ values, errors, onChange }: StepAnimalProps) => {
  const lost = values.status === Status.Perdido;
  const addDetail = (text: string) => {
    if (values.details.includes(text)) return;
    onChange(
      "details",
      [values.details.trim(), text].filter(Boolean).join(" "),
    );
  };

  return (
    <>
      <StepIntro
        title="Contanos de él"
        text={
          lost
            ? "Con pocos datos alcanza. Lo que no sepas, dejalo en blanco."
            : "Describilo, pero guardate un detalle para vos."
        }
      />
      <ChoiceChips
        label="¿Qué animal es?"
        options={typeOptions}
        value={values.animal_type}
        onChange={(v: AnimalType) => onChange("animal_type", v)}
        stretch
      />
      {lost && (
        <TextField
          id="animal_name"
          label="Nombre"
          optional
          value={values.animal_name}
          onChange={(v) => onChange("animal_name", v)}
          maxLength={100}
          placeholder="Ej: Toto"
          error={errors.animal_name}
        />
      )}
      <ChoiceChips
        label="Tamaño"
        options={sizeOptions}
        value={values.animal_size}
        onChange={(v: Size) => onChange("animal_size", v)}
        stretch
      />
      <ChoiceChips
        label="Edad"
        optional
        options={ageOptions}
        value={values.age}
        onChange={(v: Age) => onChange("age", v)}
      />
      {lost && (
        <TextField
          id="animal_breed"
          label="Raza"
          optional
          value={values.animal_breed}
          onChange={(v) => onChange("animal_breed", v)}
          maxLength={100}
          placeholder="Ej: mestizo, caniche"
          error={errors.animal_breed}
        />
      )}
      {!lost && <KeepDetailTip />}
      <div className="flex flex-col gap-2.5">
        <TextField
          id="details"
          label={lost ? "Señas particulares" : "Cómo es"}
          optional
          multiline
          value={values.details}
          onChange={(v) => onChange("details", v)}
          maxLength={1800}
          placeholder={
            lost
              ? "Color, collar, manchas, cómo reacciona..."
              : "Color, pelaje, si tiene collar..."
          }
          error={errors.details}
        />
        {lost && (
          <div className="flex flex-wrap gap-2">
            {quickDetails.map((text) => (
              <button
                key={text}
                type="button"
                onClick={() => addDetail(text)}
                disabled={values.details.includes(text)}
                className="bg-muted text-brand flex h-9 items-center gap-1 rounded-full border border-dashed border-[#9FB3E3] px-3 text-sm font-semibold disabled:opacity-50"
              >
                <Plus className="size-3.5" strokeWidth={2.6} />
                {text.replace(".", "")}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default StepAnimal;
