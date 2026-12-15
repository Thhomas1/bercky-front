"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeftRight, PawPrint, Sparkles } from "lucide-react";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { statusNames } from "@/types/animal";
import { useGetReports } from "@/hooks/useGetReports";
import { useCreateComment } from "@/hooks/useCreateComment";
import { listName, listStatus, timeAgo } from "@/lib/report";
import {
  MATCH_PREFIX,
  distanceLabel,
  findMatches,
  type MatchTarget,
} from "@/lib/matches";
import { tint } from "@/components/ReportCard";
import { pinColors } from "@/components/home/pins";
import { BottomSheet } from "./BottomSheet";

interface MatchSectionProps {
  target: MatchTarget;
  targetName: string;
  targetPlace: string;
  currentUserName?: string;
  className?: string;
}

const Thumb = ({
  report,
  distance,
}: {
  report: Report;
  distance: string | null;
}) => (
  <span className="text-brand/30 relative flex h-32 w-full items-center justify-center overflow-hidden rounded-[14px] bg-white">
    {report.photo?.startsWith("http") ? (
      <Image
        src={report.photo}
        alt=""
        fill
        sizes="240px"
        className="object-cover"
      />
    ) : (
      <PawPrint className="size-8" strokeWidth={1.6} />
    )}
    {distance && (
      <span className="absolute top-2 left-2 rounded-full bg-[#0F1B3D]/80 px-2.5 py-1 text-xs font-bold text-white">
        {distance}
      </span>
    )}
  </span>
);

export const MatchSection = ({
  target,
  targetName,
  targetPlace,
  currentUserName,
  className = "",
}: MatchSectionProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data } = useGetReports();
  const [picked, setPicked] = useState<Report | null>(null);
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const toTarget = useCreateComment(target.id);
  const toPicked = useCreateComment(picked?.id ?? 0);

  const matches = findMatches(target, (data ?? []) as Report[]);
  if (!matches.length) return null;

  const isLost = target.status === Status.Perdido;
  const title = isLost
    ? "¿Lo vieron? Puede ser alguno de estos"
    : "¿Es alguno de estos?";
  const subtitle = isLost
    ? `Vecinos vieron o tienen un animal parecido cerca de donde se perdió ${targetName}.`
    : "Animales que se perdieron cerca y en fechas parecidas.";

  const open = (report: Report) => {
    if (!currentUserName) {
      toast.error("Tenés que iniciar sesión para avisar", {
        action: {
          label: "Iniciar sesión",
          onClick: () => router.push("/auth/login"),
        },
      });
      return;
    }
    setNote("");
    setPicked(report);
  };

  const confirm = async () => {
    if (!picked) return;
    const extra = note.trim() ? `\n"${note.trim()}"` : "";
    const pickedName = listName(picked);
    const pickedPlace = picked.zonereport?.trim() || "Bernal";
    setSending(true);
    try {
      await toTarget.mutateAsync({
        content: `${MATCH_PREFIX}: ${currentUserName} cree que puede ser ${pickedName} (${statusNames[listStatus(picked)].toLowerCase()} en ${pickedPlace}). Ver aviso: /report/${picked.id}${extra}`,
      });
      await toPicked.mutateAsync({
        content: `${MATCH_PREFIX}: ${currentUserName} cree que puede ser ${targetName} (${statusNames[target.status].toLowerCase()} en ${targetPlace}). Ver aviso: /report/${target.id}${extra}`,
      });
      await queryClient.invalidateQueries({ queryKey: ["comments"] });
      toast.success("Listo, avisamos en los dos avisos");
      setPicked(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No pudimos avisar");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      className={`flex flex-col gap-3.5 rounded-[26px] bg-[#EEF2FB] p-4 sm:p-5 ${className}`}
    >
      <div className="flex flex-col gap-1">
        <span className="text-brand flex items-center gap-2 text-[13px] font-bold">
          <Sparkles className="size-4" strokeWidth={2.2} />
          Coincidencias en el barrio
        </span>
        <h2 className="font-display text-foreground text-[24px] leading-tight font-black tracking-[-0.02em] sm:text-[28px]">
          {title}
        </h2>
        <p className="text-muted-foreground text-sm leading-snug sm:text-[15px]">
          {subtitle}
        </p>
      </div>

      <div className="-mx-4 flex snap-x scroll-px-4 gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:overflow-visible sm:px-0">
        {matches.map(({ report, meters }) => {
          const status = listStatus(report);
          return (
            <article
              key={report.id}
              style={{ background: tint[status].card }}
              className="flex w-[210px] shrink-0 snap-start flex-col gap-2 rounded-[20px] p-1.5 sm:w-auto"
            >
              <Thumb report={report} distance={distanceLabel(meters)} />
              <span className="flex flex-col gap-0.5 px-1">
                <span
                  className="flex items-center gap-1.5 text-xs font-bold"
                  style={{ color: tint[status].label }}
                >
                  <span
                    className="size-2 rounded-full"
                    style={{ background: pinColors[status] }}
                  />
                  {statusNames[status]}
                </span>
                <span className="font-display text-foreground truncate text-lg font-extrabold">
                  {listName(report)}
                </span>
                <span className="text-muted-foreground truncate text-[13px]">
                  {[timeAgo(report.createdat), report.zonereport?.trim()]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </span>
              <span className="grid grid-cols-2 gap-1.5">
                <Link
                  href={`/report/${report.id}`}
                  className="text-brand flex h-10 items-center justify-center rounded-xl bg-white text-[13px] font-bold"
                >
                  Ver aviso
                </Link>
                <button
                  type="button"
                  onClick={() => open(report)}
                  className="bg-brand flex h-10 items-center justify-center rounded-xl text-[13px] font-bold text-white"
                >
                  ¡Es este!
                </button>
              </span>
            </article>
          );
        })}
      </div>

      <p className="text-xs text-[#7A86A8]">
        Mismo tipo de animal, de los últimos 30 días y ordenados por cercanía.
      </p>

      <BottomSheet
        open={!!picked}
        onOpenChange={(value) => !value && setPicked(null)}
        title={
          !picked
            ? ""
            : isLost
              ? `¿Es ${targetName} ${listStatus(picked) === Status.Transito ? "el que tienen en casa" : "el que vieron"}?`
              : `¿Es ${listName(picked)}?`
        }
        description="Vamos a dejar un comentario en los dos avisos con el link al otro, así quedan conectados."
      >
        {picked && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <span
                className="text-foreground flex h-20 flex-1 items-center justify-center rounded-2xl px-2 text-center text-sm font-bold"
                style={{ background: tint[target.status].card }}
              >
                {targetName}
              </span>
              <ArrowLeftRight className="text-brand size-6 shrink-0" />
              <span
                className="text-foreground flex h-20 flex-1 items-center justify-center rounded-2xl px-2 text-center text-sm font-bold"
                style={{ background: tint[listStatus(picked)].card }}
              >
                {listName(picked)}
              </span>
            </div>
            <label className="text-foreground flex flex-col gap-1.5 text-sm font-semibold">
              Contá por qué te parece (opcional)
              <textarea
                value={note}
                onChange={(event) => setNote(event.target.value)}
                maxLength={400}
                placeholder="Tiene el mismo collar rojo…"
                className="border-input placeholder:text-muted-foreground focus-visible:ring-ring min-h-[76px] resize-none rounded-[14px] border bg-white px-3 py-2.5 text-[15px] font-normal focus-visible:ring-2 focus-visible:outline-none"
              />
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row-reverse">
              <button
                type="button"
                onClick={confirm}
                disabled={sending}
                className="bg-brand flex h-12 items-center justify-center rounded-[14px] text-[15px] font-bold text-white disabled:opacity-60 sm:flex-1"
              >
                {sending ? "Avisando..." : "Sí, avisar a los dos"}
              </button>
              <button
                type="button"
                onClick={() => setPicked(null)}
                className="border-input text-foreground hover:bg-muted flex h-12 items-center justify-center rounded-[14px] border-[1.5px] text-[15px] font-semibold sm:flex-1"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </BottomSheet>
    </section>
  );
};

export default MatchSection;
