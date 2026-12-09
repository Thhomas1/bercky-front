"use client";

import { useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import { useUpdateUser } from "@/hooks/useUpdateUser";
import type { Profile, UpdateUser } from "@/types/user";
import { BottomSheet } from "@/components/report/BottomSheet";

interface EditProfileSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: Profile;
}

const inputClass =
  "border-input text-foreground placeholder:text-muted-foreground focus-visible:ring-ring h-12 w-full min-w-0 rounded-[14px] border bg-white px-3.5 text-base focus-visible:ring-2 focus-visible:outline-none";

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className="text-destructive text-[13px]">{message}</p> : null;

export const EditProfileSheet = ({
  open,
  onOpenChange,
  user,
}: EditProfileSheetProps) => {
  const updateUserMutation = useUpdateUser(user.id);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateUser>();

  useEffect(() => {
    reset({
      name: user.name || "",
      lastname: user.lastname || "",
      phonenumber: user.phonenumber || "",
      zone: user.zone || "",
    });
  }, [user, reset, open]);

  const onSubmit: SubmitHandler<UpdateUser> = async (data) => {
    await updateUserMutation.mutateAsync(data);
    toast.success("¡Perfil actualizado!");
    onOpenChange(false);
  };

  return (
    <BottomSheet open={open} onOpenChange={onOpenChange} title="Editar perfil">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-2.5">
          <label className="flex min-w-0 flex-col gap-1.5">
            <span className="text-foreground text-[15px] font-semibold">
              Nombre
            </span>
            <input
              className={inputClass}
              {...register("name", { required: "El nombre es obligatorio" })}
            />
            <FieldError message={errors.name?.message} />
          </label>
          <label className="flex min-w-0 flex-col gap-1.5">
            <span className="text-foreground text-[15px] font-semibold">
              Apellido
            </span>
            <input
              className={inputClass}
              {...register("lastname", {
                required: "El apellido es obligatorio",
              })}
            />
            <FieldError message={errors.lastname?.message} />
          </label>
        </div>

        {user.mail && (
          <label className="flex flex-col gap-1.5">
            <span className="text-foreground text-[15px] font-semibold">
              Email
            </span>
            <input
              value={user.mail}
              disabled
              title="El email no se puede cambiar por acá"
              className="border-input bg-muted text-muted-foreground h-12 w-full cursor-not-allowed rounded-[14px] border px-3.5 text-base"
            />
          </label>
        )}

        <label className="flex flex-col gap-1.5">
          <span className="text-foreground text-[15px] font-semibold">
            Teléfono
          </span>
          <input
            type="tel"
            placeholder="Ej: 1123456789"
            className={inputClass}
            {...register("phonenumber", {
              required: "Sumá un teléfono para que puedan contactarte.",
              pattern: {
                value: /^\+?[0-9]{8,13}$/,
                message:
                  "Ingresá un número válido de Argentina (solo números, ej: 1123456789)",
              },
            })}
          />
          <FieldError message={errors.phonenumber?.message} />
          <span className="text-muted-foreground flex items-start gap-2 text-[13px] leading-snug">
            <Lock className="mt-0.5 size-[15px] shrink-0" strokeWidth={2} />
            No es público. Solo lo ve un vecino con cuenta cuando te contacta
            por uno de tus reportes.
          </span>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-foreground text-[15px] font-semibold">
            Zona
          </span>
          <input
            className={inputClass}
            {...register("zone", { required: "La zona es obligatoria" })}
          />
          <FieldError message={errors.zone?.message} />
        </label>

        <button
          type="submit"
          disabled={updateUserMutation.isPending}
          className="bg-brand font-display mt-1 flex h-14 items-center justify-center rounded-2xl text-[19px] font-bold text-white transition-transform active:scale-[0.98] disabled:opacity-50"
        >
          {updateUserMutation.isPending ? "Guardando..." : "Guardar cambios"}
        </button>
      </form>
    </BottomSheet>
  );
};

export default EditProfileSheet;
