// app/reports/[reportId]/edit/page.tsx
"use client";

import { use } from "react";
import { useGetReport } from "@/hooks/useGetReport";
import EditReportForm from "@/components/EditReportForm";

export default function EditReportPage({
  params,
}: {
  params: Promise<{ reportId: string }>;
}) {
  const resolvedParams = use(params);
  const reportId = Number(resolvedParams.reportId);

  // traemos los datos actuales del reporte para precargar el form
  const { data: report, isLoading, isError } = useGetReport(reportId);

  if (isLoading)
    return (
      <p className="text-muted-foreground p-10 text-center">
        Cargando datos para editar...
      </p>
    );
  if (isError || !report)
    return (
      <p className="text-destructive p-10 text-center">
        No se encontró el reporte.
      </p>
    );

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-foreground mb-6 text-[28px] font-extrabold tracking-[-0.02em] sm:text-4xl">
        Editar reporte
      </h1>
      <EditReportForm report={report} />
    </main>
  );
}
