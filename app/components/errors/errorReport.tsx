"use client";

import { SearchX, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

export const ErrorReport = () => {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, type: "spring", bounce: 0.4 }}
        className="flex flex-col items-center"
      >
        <div className="bg-lost-soft mb-6 flex h-20 w-20 items-center justify-center rounded-full">
          <SearchX className="text-destructive h-10 w-10" strokeWidth={1.5} />
        </div>
        <h2 className="font-display text-foreground mb-2 text-[28px] font-extrabold tracking-[-0.02em]">
          ¡Ups! Reporte no encontrado
        </h2>
        <p className="text-muted-foreground mb-8 max-w-sm text-sm leading-relaxed">
          Inicia sesion arriba para poder el detalle de los reportes!
        </p>
        <Link
          href="/"
          className="group bg-brand shadow-brand/20 hover:bg-brand/90 flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-95"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Volver al inicio</span>
        </Link>
      </motion.div>
    </main>
  );
};

export default ErrorReport;
