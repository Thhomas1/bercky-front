"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useCreateComment } from "@/hooks/useCreateComment";
import { BottomSheet } from "./BottomSheet";

type When = "ahora" | "rato" | "otro";

const whenOptions: { value: When; label: string }[] = [
  { value: "ahora", label: "Ahora" },
  { value: "rato", label: "Hace un rato" },
  { value: "otro", label: "Otro horario" },
];

interface SightingSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reportId: number;
  animalLabel: string;
}

export const SightingSheet = ({
  open,
  onOpenChange,
  reportId,
  animalLabel,
}: SightingSheetProps) => {
  const [place, setPlace] = useState("");
  const [when, setWhen] = useState<When>("ahora");
  const [customTime, setCustomTime] = useState("");
  const [note, setNote] = useState("");
  const { mutate: createComment, isPending } = useCreateComment(reportId);

  const seenAt = () => {
    if (when === "rato") return new Date(Date.now() - 60 * 60 * 1000);
    if (when === "otro" && customTime) return new Date(customTime);
    return new Date();
  };

  const whenText = () => {
    if (when === "ahora") return "recién";
    if (when === "rato") return "hace un rato";
    return seenAt().toLocaleString("es-AR", {
      day: "numeric",
      month: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const canSubmit =
    place.trim().length > 0 && (when !== "otro" || !!customTime) && !isPending;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    const extra = note.trim() ? ` ${note.trim()}` : "";
    createComment(
      {
        content: `Lo vi en ${place.trim()}, ${whenText()}.${extra}`,
        kind: "avistamiento",
        place: place.trim(),
        seen_at: seenAt().toISOString(),
      },
      {
        onSuccess: () => {
          toast.success("¡Gracias! Tu aviso quedó en el reporte.");
          setPlace("");
          setNote("");
          setWhen("ahora");
          setCustomTime("");
          onOpenChange(false);
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      title={`¿Dónde viste a ${animalLabel}?`}
      description="Tu aviso queda publicado en el reporte para su familia."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-foreground text-[15px] font-semibold">
            Esquina o lugar
          </span>
          <input
            value={place}
            onChange={(event) => setPlace(event.target.value)}
            placeholder="Ej: Mitre y Zapiola"
            required
            className="border-input text-foreground placeholder:text-muted-foreground focus-visible:ring-ring h-12 rounded-[14px] border bg-white px-3.5 text-base focus-visible:ring-2 focus-visible:outline-none"
          />
        </label>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-foreground mb-2 text-[15px] font-semibold">
            ¿Cuándo?
          </legend>
          <div className="flex flex-wrap gap-2">
            {whenOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setWhen(option.value)}
                aria-pressed={when === option.value}
                className={`rounded-full border px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                  when === option.value
                    ? "border-brand bg-brand text-white"
                    : "border-input text-brand hover:bg-brand-soft bg-white"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          {when === "otro" && (
            <input
              type="datetime-local"
              value={customTime}
              onChange={(event) => setCustomTime(event.target.value)}
              aria-label="Fecha y hora en que lo viste"
              className="border-input text-foreground focus-visible:ring-ring h-12 rounded-[14px] border bg-white px-3.5 text-base focus-visible:ring-2 focus-visible:outline-none"
            />
          )}
        </fieldset>

        <label className="flex flex-col gap-1.5">
          <span className="text-foreground text-[15px] font-semibold">
            Algo más{" "}
            <span className="text-muted-foreground font-normal">
              (opcional)
            </span>
          </span>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            maxLength={500}
            placeholder="Hacia dónde iba, si tenía collar..."
            className="border-input text-foreground placeholder:text-muted-foreground focus-visible:ring-ring resize-none rounded-[14px] border bg-white px-3.5 py-3 text-base focus-visible:ring-2 focus-visible:outline-none"
          />
        </label>

        <button
          type="submit"
          disabled={!canSubmit}
          className="bg-brand font-display mt-1 flex h-14 items-center justify-center rounded-2xl text-[19px] font-bold text-white transition-transform active:scale-[0.98] disabled:opacity-50"
        >
          {isPending ? "Enviando..." : "Avisar a su familia"}
        </button>
      </form>
    </BottomSheet>
  );
};

export default SightingSheet;
