"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { House } from "lucide-react";
import { useUpdateReport } from "@/hooks/useUpdateReport";
import { Status } from "@/types/enums";
import { BottomSheet } from "@/components/report/BottomSheet";

export const ReturnedHomeButton = ({
  reportId,
  name,
}: {
  reportId: number;
  name: string;
}) => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useUpdateReport(reportId);

  const confirm = async () => {
    const formData = new FormData();
    formData.append("status", Status.Encontrado);
    formData.append("istransit", "false");
    try {
      await mutateAsync(formData);
      await queryClient.invalidateQueries({ queryKey: ["my-reports"] });
      setOpen(false);
      toast.success(`¡Qué alegría! ${name} ya está en casa.`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "No pudimos actualizarlo",
      );
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="bg-found flex h-[42px] items-center justify-center gap-2 rounded-xl text-sm font-bold text-white transition-transform active:scale-[0.98]"
      >
        <House className="size-4" strokeWidth={2.2} />
        ¡Volvió a casa!
      </button>
      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        title={`¿${name} volvió a casa?`}
        description="El aviso pasa a Encontrado y deja de aparecer como buscado en el barrio."
      >
        <div className="flex flex-col gap-2.5 sm:flex-row-reverse">
          <button
            type="button"
            onClick={confirm}
            disabled={isPending}
            className="bg-found flex h-12 items-center justify-center rounded-[14px] text-[15px] font-bold text-white disabled:opacity-60 sm:flex-1"
          >
            {isPending ? "Guardando..." : "Sí, volvió a casa"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="border-input text-foreground hover:bg-muted flex h-12 items-center justify-center rounded-[14px] border-[1.5px] text-[15px] font-semibold sm:flex-1"
          >
            Todavía no
          </button>
        </div>
      </BottomSheet>
    </>
  );
};

export default ReturnedHomeButton;
