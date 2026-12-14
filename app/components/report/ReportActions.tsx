"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, House, Pencil, Printer } from "lucide-react";
import { Status } from "@/types/enums";
import { ShareButton } from "./ShareButton";
import { SightingSheet } from "./SightingSheet";
import { ClaimSheet } from "./ClaimSheet";

interface ReportActionsProps {
  reportId: number;
  status: Status;
  isOwner: boolean;
  isLoggedIn: boolean;
  animalLabel: string;
  finderName: string;
  shareText: string;
  shareUrl: string;
}

const primaryClass =
  "bg-brand font-display flex h-14 w-full items-center justify-center gap-2.5 rounded-2xl text-[19px] font-bold text-white transition-transform active:scale-[0.98] sm:h-16 sm:text-[22px]";

export const ReportActions = ({
  reportId,
  status,
  isOwner,
  isLoggedIn,
  animalLabel,
  finderName,
  shareText,
  shareUrl,
}: ReportActionsProps) => {
  const router = useRouter();
  const [sightingOpen, setSightingOpen] = useState(false);
  const [claimOpen, setClaimOpen] = useState(false);

  const requireLogin = (open: () => void) => {
    if (isLoggedIn) return open();
    toast.error("Tenés que iniciar sesión para avisar", {
      action: {
        label: "Iniciar sesión",
        onClick: () => router.push("/auth/login"),
      },
    });
  };

  if (isOwner) {
    return (
      <div className="flex flex-col gap-2.5">
        <ShareButton
          text={shareText}
          url={shareUrl}
          label="Compartir el reporte"
          className="bg-brand font-display hover:bg-brand/90 h-14 rounded-2xl text-[19px] font-bold text-white sm:h-16 sm:text-[22px]"
        />
        <Link
          href={`/report/${reportId}/edit`}
          className="bg-brand-soft text-brand flex h-12 items-center justify-center gap-2 rounded-[14px] text-[15px] font-semibold"
        >
          <Pencil className="size-4" />
          Editar el reporte
        </Link>
        <Link
          href={`/cartel/${reportId}`}
          className="bg-brand-soft text-brand flex h-12 items-center justify-center gap-2 rounded-[14px] text-[15px] font-semibold"
        >
          <Printer className="size-4" />
          Imprimir cartel con QR
        </Link>
        <p className="text-muted-foreground text-[13px] leading-snug">
          Compartilo en los grupos del barrio: es lo que más ayuda.
        </p>
      </div>
    );
  }

  const isLost = status === Status.Perdido;

  return (
    <div className="flex flex-col gap-2.5">
      {isLost ? (
        <button
          type="button"
          onClick={() => requireLogin(() => setSightingOpen(true))}
          className={primaryClass}
        >
          <Eye className="size-[22px]" strokeWidth={2} />
          Lo vi
        </button>
      ) : (
        <button
          type="button"
          onClick={() => requireLogin(() => setClaimOpen(true))}
          className={primaryClass}
        >
          <House className="size-[22px]" strokeWidth={2} />
          Es mi mascota
        </button>
      )}
      <ShareButton text={shareText} url={shareUrl} />
      {isLost && (
        <Link
          href={`/cartel/${reportId}`}
          className="text-brand flex items-center justify-center gap-2 py-1.5 text-[15px] font-semibold"
        >
          <Printer className="size-4" />
          Imprimí el cartel y pegalo en el barrio
        </Link>
      )}
      {!isLost && (
        <p className="text-muted-foreground text-[13px] leading-snug">
          Para confirmar, {finderName} te puede pedir una foto o un detalle que
          solo vos sepas. Nunca pagues para recuperar a tu mascota.
        </p>
      )}

      <SightingSheet
        open={sightingOpen}
        onOpenChange={setSightingOpen}
        reportId={reportId}
        animalLabel={animalLabel}
      />
      <ClaimSheet
        open={claimOpen}
        onOpenChange={setClaimOpen}
        reportId={reportId}
        finderName={finderName}
      />
    </div>
  );
};

export default ReportActions;
