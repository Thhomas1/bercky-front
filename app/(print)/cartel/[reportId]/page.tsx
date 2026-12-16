"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { useGetReport } from "@/hooks/useGetReport";
import { Poster } from "@/components/poster/Poster";
import type { ReportDetail } from "@/types/report";
import { reportUrl } from "@/lib/report";

export default function PosterPage({
  params,
}: {
  params: Promise<{ reportId: string }>;
}) {
  const { reportId } = use(params);
  const id = Number(reportId);
  const { data, isLoading, isError } = useGetReport(id);
  const report = data as ReportDetail | undefined;

  return (
    <div className="bg-muted min-h-screen print:bg-white">
      <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link
            href={`/report/${id}`}
            className="text-brand flex items-center gap-1.5 text-[15px] font-semibold"
          >
            <ArrowLeft className="size-4" />
            Volver al aviso
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            disabled={!report}
            className="bg-brand hidden h-11 items-center gap-2 rounded-xl px-5 text-[15px] font-bold text-white transition-transform active:scale-[0.98] disabled:opacity-50 sm:flex"
          >
            <Printer className="size-[18px]" />
            Imprimir o guardar PDF
          </button>
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-6 sm:px-8 sm:py-10 print:max-w-none print:p-0">
        {isLoading && (
          <p className="text-muted-foreground py-20 text-center">
            Armando el cartel...
          </p>
        )}
        {isError && (
          <p className="text-lost py-20 text-center">
            No pudimos cargar el aviso. Probá de nuevo en un rato.
          </p>
        )}
        {report && (
          <>
            <p className="text-muted-foreground text-center text-sm sm:hidden">
              Sacale una captura al cartel y compartila en los grupos del
              barrio!
            </p>
            <p className="text-muted-foreground hidden text-center text-sm sm:block print:hidden">
              Tamaño A4. Para el PDF, elegí &quot;Guardar como PDF&quot; en la
              ventana de impresión.
            </p>
            <Poster report={report} url={reportUrl(id)} />
          </>
        )}
      </main>
    </div>
  );
}
