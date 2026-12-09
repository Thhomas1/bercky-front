"use client";

import { useState } from "react";
import { toast } from "sonner";
import { CircleHelp, Images, TriangleAlert } from "lucide-react";
import { useCreateComment } from "@/hooks/useCreateComment";
import { useGetMyReports } from "@/hooks/useGetMyReports";
import { reportUrl, timeAgo } from "@/lib/report";
import type { Report } from "@/types/report";
import { BottomSheet } from "./BottomSheet";

interface ClaimSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reportId: number;
  finderName: string;
}

const tips = [
  {
    icon: Images,
    title: "Tené a mano fotos de antes.",
    text: "Las que tengas en el celular de cuando estaba en casa.",
    tone: "bg-brand-soft text-brand",
  },
  {
    icon: CircleHelp,
    title: "Te van a preguntar algo que no se publicó.",
    text: "Una mancha, una cicatriz o algo del collar.",
    tone: "bg-brand-soft text-brand",
  },
  {
    icon: TriangleAlert,
    title: "Nadie te puede cobrar.",
    text: "Si te piden plata, no sigas.",
    tone: "bg-lost-soft text-lost",
  },
];

const reportOptionLabel = (report: Report) =>
  report.animal_name?.trim() ||
  report.description?.trim().slice(0, 40) ||
  report.zonereport;

const ClaimForm = ({
  reportId,
  finderName,
  onDone,
}: {
  reportId: number;
  finderName: string;
  onDone: () => void;
}) => {
  const { data: myReports } = useGetMyReports();
  const [selected, setSelected] = useState<number | null>(null);
  const { mutate: createComment, isPending } = useCreateComment(reportId);

  const options = (myReports ?? []).filter((report) => report.id !== reportId);
  const message = selected
    ? `Hola ${finderName}, creo que es mi mascota. Este es el reporte que publiqué cuando se perdió: ${reportUrl(selected)}`
    : `Hola ${finderName}, creo que es mi mascota. Tengo fotos para mostrarte.`;

  const handleSend = () => {
    createComment(
      { content: message },
      {
        onSuccess: () => {
          toast.success(`Le dejamos tu mensaje a ${finderName}.`);
          onDone();
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-2.5">
        {tips.map(({ icon: Icon, title, text, tone }) => (
          <li key={title} className="flex items-start gap-3">
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-[10px] ${tone}`}
            >
              <Icon className="size-[17px]" strokeWidth={2} />
            </span>
            <p className="text-muted-foreground text-[15px] leading-snug">
              <strong className="text-foreground">{title}</strong> {text}
            </p>
          </li>
        ))}
      </ul>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-foreground mb-2 text-[15px] font-semibold">
          ¿Publicaste que se te perdió?
        </legend>
        {options.map((report) => (
          <ClaimOption
            key={report.id}
            checked={selected === report.id}
            onSelect={() => setSelected(report.id)}
            title={reportOptionLabel(report)}
            subtitle={`Publicado ${timeAgo(report.createdat)}, ${report.zonereport}`}
          />
        ))}
        <ClaimOption
          checked={selected === null}
          onSelect={() => setSelected(null)}
          title="No publiqué ninguno"
          subtitle="Igual podés escribirle"
        />
      </fieldset>

      <div className="bg-muted flex flex-col gap-1 rounded-[14px] px-3.5 py-3">
        <span className="text-muted-foreground text-[13px] font-semibold">
          Mensaje que le dejás a {finderName}
        </span>
        <p className="text-foreground text-sm leading-snug break-words">
          {message}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSend}
        disabled={isPending}
        className="bg-brand font-display flex h-14 items-center justify-center rounded-2xl text-[19px] font-bold text-white transition-transform active:scale-[0.98] disabled:opacity-50"
      >
        {isPending ? "Enviando..." : "Dejarle el mensaje"}
      </button>
    </div>
  );
};

const ClaimOption = ({
  checked,
  onSelect,
  title,
  subtitle,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  subtitle: string;
}) => (
  <button
    type="button"
    role="radio"
    aria-checked={checked}
    onClick={onSelect}
    className={`flex items-center gap-3 rounded-[14px] bg-white px-3.5 py-3 text-left transition-colors ${
      checked ? "border-brand border-2" : "border"
    }`}
  >
    <span
      className={`size-[18px] shrink-0 rounded-full ${
        checked ? "border-brand border-[6px]" : "border-input border-2"
      }`}
    />
    <span className="flex min-w-0 flex-col">
      <span className="text-foreground truncate text-[15px] font-semibold">
        {title}
      </span>
      <span className="text-muted-foreground truncate text-[13px]">
        {subtitle}
      </span>
    </span>
  </button>
);

export const ClaimSheet = ({
  open,
  onOpenChange,
  reportId,
  finderName,
}: ClaimSheetProps) => (
  <BottomSheet
    open={open}
    onOpenChange={onOpenChange}
    title={`Antes de escribirle a ${finderName}`}
  >
    <ClaimForm
      reportId={reportId}
      finderName={finderName}
      onDone={() => onOpenChange(false)}
    />
  </BottomSheet>
);

export default ClaimSheet;
