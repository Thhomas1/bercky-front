"use client";

import { useForm, useWatch, SubmitHandler } from "react-hook-form";
import { motion } from "motion/react";
import {
  MapPin,
  Camera,
  Info,
  Send,
  PawPrint,
  Tag,
  Ruler,
  Calendar,
  Map,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCreateReport } from "@/hooks/useCreateReport";
import { toast } from "sonner";
import { statusLabels } from "@/types/animal";
import { Status, AnimalType, Size } from "@/types/enums";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supa";
import { ACCEPTED_IMAGE_TYPES, validateImage } from "@/lib/utils";
import { ErrorForm } from "./errors/errorForm";
import dynamic from "next/dynamic";
import { KeepDetailTip } from "./report/KeepDetailTip";
import type { ReportLocation } from "@/types/report";

// leaflet needs window, so it cannot render on the server
const LocationPicker = dynamic(() => import("./LocationPicker"), {
  ssr: false,
});

type ReportFormValues = {
  status: Status;
  zonereport: string;
  spotted: string;
  description: string;
  animal_name: string;
  animal_type: AnimalType;
  animal_breed: string;
  animal_size: Size;
  animal_age: number;
  photo: FileList;
};

export default function ReportForm() {
  const router = useRouter();
  const createReportMutation = useCreateReport();

  const [userId, setUserId] = useState<string | null>(null);
  const [location, setLocation] = useState<ReportLocation | null>(null);

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUserId(session?.user?.id || null);
    };
    checkUser();
  }, []);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ReportFormValues>({
    defaultValues: {
      status: Status.Perdido,
      animal_type: AnimalType.Perro,
      animal_size: Size.Mediano,
    },
  });

  const onSubmit: SubmitHandler<ReportFormValues> = async (data) => {
    try {
      const formData = new FormData();

      // reporte
      formData.append("status", data.status);
      formData.append("istransit", String(data.status === Status.Transito));
      formData.append("zonereport", data.zonereport);
      formData.append("spotted", data.spotted);
      formData.append("description", data.description);
      if (location) {
        formData.append("lat", String(location.lat));
        formData.append("lng", String(location.lng));
      }

      // animal
      formData.append("animal_name", data.animal_name || "desconocido");
      formData.append("animal_type", data.animal_type);
      formData.append("animal_breed", data.animal_breed || "desconocida");
      formData.append("animal_size", data.animal_size);
      formData.append("animal_age", String(data.animal_age || 1));

      if (data.photo && data.photo.length > 0) {
        formData.append("imageFile", data.photo[0]);
      }

      await createReportMutation.mutateAsync(formData);

      toast.success("¡Reporte creado con éxito!", {
        description: "Tu reporte ya está visible para toda la comunidad.",
      });
      router.push(`/profile`);
    } catch (error) {
      console.error("Error al publicar el reporte:", error);
    }
  };

  const isSubmitting = createReportMutation.isPending;
  const status = useWatch({ control, name: "status" });

  if (!userId) return <ErrorForm />;

  return (
    <main className="flex justify-center px-4 py-12 pb-28 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-card w-full max-w-2xl overflow-hidden rounded-2xl border border-black/5 p-6 shadow-lg sm:p-8 dark:border-white/5"
      >
        <div className="mb-8 text-center sm:text-left">
          <h1 className="font-display text-foreground text-[28px] leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
            Crear un nuevo reporte
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Completá los datos para que la comunidad pueda ayudarte.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-3">
            <label className="text-foreground text-sm font-semibold">
              ¿Cuál es la situación?
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                Status.Perdido,
                Status.Visto,
                Status.Transito,
                Status.Encontrado,
              ].map((statusOption) => (
                <label
                  key={statusOption}
                  className="bg-background hover:bg-muted border-input has-[:checked]:border-brand has-[:checked]:bg-brand-soft has-[:checked]:text-brand dark:has-[:checked]:text-brand flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-all"
                >
                  <input
                    type="radio"
                    value={statusOption}
                    className="sr-only"
                    defaultChecked={statusOption === Status.Perdido}
                    {...register("status", {
                      required: "Seleccioná una opción",
                    })}
                  />
                  {statusLabels[statusOption]}
                </label>
              ))}
            </div>
          </div>

          <hr className="border-black/5 dark:border-white/5" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
                <PawPrint className="text-muted-foreground h-4 w-4" />
                Nombre (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej: Firulais"
                className="bg-background placeholder:text-muted-foreground border-input focus:ring-ring/40 flex h-11 w-full rounded-xl border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
                {...register("animal_name")}
              />
            </div>

            <div className="space-y-2">
              <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
                <Tag className="text-muted-foreground h-4 w-4" />
                Tipo de animal *
              </label>
              <select
                className="bg-background border-input focus:ring-ring/40 flex h-11 w-full rounded-xl border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
                {...register("animal_type")}
              >
                <option value={AnimalType.Perro}>Perro</option>
                <option value={AnimalType.Gato}>Gato</option>
                <option value={AnimalType.Otro}>Otro</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
                <Info className="text-muted-foreground h-4 w-4" />
                Raza (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej: Caniche, Mestizo..."
                className="bg-background placeholder:text-muted-foreground border-input focus:ring-ring/40 flex h-11 w-full rounded-xl border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
                {...register("animal_breed")}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
                  <Ruler className="text-muted-foreground h-4 w-4" />
                  Tamaño *
                </label>
                <select
                  className="bg-background border-input focus:ring-ring/40 flex h-11 w-full rounded-xl border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
                  {...register("animal_size")}
                >
                  <option value={Size.Peque}>Pequeño</option>
                  <option value={Size.Mediano}>Mediano</option>
                  <option value={Size.Grande}>Grande</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
                  <Calendar className="text-muted-foreground h-4 w-4" />
                  Edad aprox.
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="Ej: 3"
                  className="bg-background placeholder:text-muted-foreground border-input focus:ring-ring/40 flex h-11 w-full rounded-xl border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
                  {...register("animal_age")}
                />
              </div>
            </div>
          </div>

          <hr className="border-black/5 dark:border-white/5" />

          {/* ================= UBICACIÓN Y DESCRIPCIÓN ================= */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
                <MapPin className="text-muted-foreground h-4 w-4" />
                Zona / Barrio (General) *
              </label>
              <input
                type="text"
                placeholder="Ej: Centro de Bernal"
                className="bg-background placeholder:text-muted-foreground border-input focus:ring-ring/40 flex h-11 w-full rounded-xl border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
                {...register("zonereport", {
                  required: "La zona es obligatoria",
                })}
              />
              {errors.zonereport && (
                <p className="text-destructive text-xs">
                  {errors.zonereport.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
                <Map className="text-muted-foreground h-4 w-4" />
                Lugar exacto (Calles) *
              </label>
              <input
                type="text"
                placeholder="Ej: 9 de Julio y Belgrano"
                className="bg-background placeholder:text-muted-foreground border-input focus:ring-ring/40 flex h-11 w-full rounded-xl border px-4 py-2 text-sm focus:ring-2 focus:outline-none"
                {...register("spotted", {
                  required: "El lugar exacto es obligatorio",
                })}
              />
              {errors.spotted && (
                <p className="text-destructive text-xs">
                  {errors.spotted.message}
                </p>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
              <MapPin className="text-muted-foreground h-4 w-4" />
              Marcá el punto en el mapa (Opcional)
            </label>
            <LocationPicker value={location} onChange={setLocation} />
          </div>
          {status !== Status.Perdido && <KeepDetailTip />}
          <div className="space-y-2">
            <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
              <Info className="text-muted-foreground h-4 w-4" />
              Descripción extra
            </label>
            <textarea
              rows={3}
              placeholder="Ej: Tiene collar rojo. Es muy asustadizo."
              className="bg-background placeholder:text-muted-foreground border-input focus:ring-ring/40 flex w-full resize-none rounded-xl border px-4 py-3 text-sm focus:ring-2 focus:outline-none"
              {...register("description")}
            />
          </div>
          <div className="space-y-2">
            <label className="text-foreground flex items-center gap-2 text-sm font-semibold">
              <Camera className="text-muted-foreground h-4 w-4" />
              Foto del animal (Opcional)
            </label>
            <input
              type="file"
              accept={ACCEPTED_IMAGE_TYPES}
              className="bg-background text-muted-foreground border-input file:bg-brand-soft file:text-brand hover:file:bg-brand-soft focus:ring-ring/40 flex w-full cursor-pointer rounded-xl border px-3 py-2 text-sm file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:px-4 file:py-1.5 file:text-sm file:font-semibold focus:ring-2 focus:outline-none"
              {...register("photo", { validate: validateImage })}
            />
            {errors.photo && (
              <p className="text-destructive text-xs">{errors.photo.message}</p>
            )}
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group bg-brand shadow-brand/20 hover:bg-brand/90 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:pointer-events-none disabled:opacity-70"
            >
              {isSubmitting ? (
                <span className="animate-pulse">Publicando reporte...</span>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Publicar Reporte</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </main>
  );
}
