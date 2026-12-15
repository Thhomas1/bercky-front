"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, SubmitHandler } from "react-hook-form";
import { toast } from "sonner";
import { ImagePlus, Link2, Pencil, Send, X } from "lucide-react";
import { ACCEPTED_IMAGE_TYPES, validateImage } from "@/lib/utils";
import type { Comment } from "@/types/comment";
import { useCreateComment } from "@/hooks/useCreateComment";
import { useUpdateComment } from "@/hooks/useUpdateComment";
import { timeAgo } from "@/lib/report";
import { MATCH_PREFIX, matchLink } from "@/lib/matches";

interface CommentListProps {
  comments: Comment[];
  reportId: number;
  currentUserId?: number;
  isLoading: boolean;
}

type CommentFormValues = {
  content: string;
  photo?: FileList;
};

export const CommentList = ({
  comments,
  reportId,
  currentUserId,
  isLoading,
}: CommentListProps) => {
  const router = useRouter();
  const { mutate: createComment, isPending } = useCreateComment(reportId);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    resetField,
    formState: { isValid, errors },
  } = useForm<CommentFormValues>({
    defaultValues: { content: "" },
    mode: "onChange",
  });

  const onSubmit: SubmitHandler<CommentFormValues> = (data) => {
    if (!data.content.trim()) return;
    if (!currentUserId) {
      toast.error("Tenés que iniciar sesión para comentar", {
        action: {
          label: "Iniciar sesión",
          onClick: () => router.push("/auth/login"),
        },
      });
      return;
    }
    createComment(
      { content: data.content.trim(), photo: data.photo?.[0] },
      {
        onSuccess: () => reset(),
        onError: (error) => toast.error(error.message),
      },
    );
  };

  const photo = watch("photo")?.[0];

  return (
    <section className="flex flex-col gap-3.5">
      <h2 className="font-display text-foreground text-[22px] font-extrabold tracking-[-0.01em] sm:text-[26px] lg:text-[30px]">
        Comentarios
      </h2>
      <p className="text-muted-foreground text-[15px] leading-relaxed">
        Compartir el reporte ayuda a que llegue a más vecinos.
      </p>
      {isLoading ? (
        <p className="text-muted-foreground text-sm">Cargando...</p>
      ) : comments.length > 0 ? (
        <div className="flex flex-col gap-4">
          {comments.map((comment) => (
            <CommentRow
              key={comment.id}
              comment={comment}
              reportId={reportId}
              isOwner={currentUserId === comment.user.id}
            />
          ))}
        </div>
      ) : (
        <p className="text-muted-foreground text-[15px]">
          Todavía no hay comentarios.
        </p>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-1 flex flex-wrap gap-2 lg:max-w-xl"
      >
        <label className="flex flex-1">
          <span className="sr-only">Escribí un comentario</span>
          <input
            {...register("content", { required: true })}
            disabled={isPending}
            maxLength={1000}
            placeholder="Escribí un comentario"
            className="border-input text-foreground placeholder:text-muted-foreground focus-visible:ring-ring h-12 flex-1 rounded-[14px] border bg-white px-3.5 text-base focus-visible:ring-2 focus-visible:outline-none disabled:opacity-50"
          />
        </label>
        <label
          aria-label="Adjuntar foto"
          className="bg-brand-soft text-brand flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-[14px] transition-colors has-[:disabled]:opacity-50 has-[:focus-visible]:ring-2"
        >
          <ImagePlus className="size-[18px]" strokeWidth={2} />
          <input
            type="file"
            accept={ACCEPTED_IMAGE_TYPES}
            disabled={isPending}
            className="sr-only"
            {...register("photo", { validate: validateImage })}
          />
        </label>
        <button
          type="submit"
          disabled={isPending || !isValid}
          aria-label="Enviar comentario"
          className="bg-brand-soft text-brand flex size-12 shrink-0 items-center justify-center rounded-[14px] transition-colors disabled:opacity-50"
        >
          <Send className="size-[18px]" strokeWidth={2} />
        </button>
        {errors.photo ? (
          <p role="alert" className="text-destructive w-full text-sm">
            {errors.photo.message}
          </p>
        ) : (
          photo && (
            <p className="text-muted-foreground flex w-full items-center gap-1.5 text-sm">
              <span className="truncate">{photo.name}</span>
              <button
                type="button"
                onClick={() => resetField("photo")}
                disabled={isPending}
                aria-label="Quitar foto"
                className="hover:text-foreground p-1"
              >
                <X className="size-3.5" />
              </button>
            </p>
          )
        )}
      </form>
    </section>
  );
};

const CommentBody = ({ content }: { content: string }) => {
  const linked = content.startsWith(MATCH_PREFIX) ? matchLink(content) : null;
  if (!linked)
    return (
      <p className="text-muted-foreground text-[15px] leading-relaxed break-words sm:text-base">
        {content}
      </p>
    );
  const [text, note] = content
    .slice(MATCH_PREFIX.length + 1)
    .replace(/\s*Ver aviso: \/report\/\d+/, "")
    .split("\n");
  return (
    <div className="mt-1 flex flex-col gap-2 rounded-2xl bg-[#EEF2FB] p-3">
      <span className="text-brand flex items-center gap-1.5 text-xs font-bold">
        <Link2 className="size-3.5" strokeWidth={2.4} />
        Posible coincidencia
      </span>
      <p className="text-foreground text-[15px] leading-snug">{text.trim()}</p>
      {note && <p className="text-muted-foreground text-sm italic">{note}</p>}
      <Link
        href={`/report/${linked}`}
        className="bg-brand self-start rounded-[10px] px-3.5 py-2 text-sm font-bold text-white"
      >
        Ver el otro aviso
      </Link>
    </div>
  );
};

const CommentRow = ({
  comment,
  reportId,
  isOwner,
}: {
  comment: Comment;
  reportId: number;
  isOwner: boolean;
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(comment.content);
  const { mutate: updateComment, isPending: isSaving } =
    useUpdateComment(reportId);

  const handleSave = () => {
    const content = draft.trim();
    if (!content || content === comment.content) {
      setIsEditing(false);
      return;
    }
    updateComment(
      { id: comment.id, content },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  const handleCancel = () => {
    setDraft(comment.content);
    setIsEditing(false);
  };

  return (
    <div className="flex gap-2.5">
      <Link
        href={`/user/${comment.user.id}`}
        aria-label={`Ver perfil de ${comment.user.name}`}
        className="bg-brand-soft text-brand flex size-[34px] shrink-0 items-center justify-center rounded-full text-sm font-bold"
      >
        {comment.user.name.charAt(0).toUpperCase()}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="flex items-baseline gap-2 text-sm">
          <Link
            href={`/user/${comment.user.id}`}
            className="text-foreground font-bold hover:underline"
          >
            {comment.user.name}
          </Link>
          <span className="text-muted-foreground">
            {timeAgo(comment.createdat)}
          </span>
          {isOwner && !isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label="Editar comentario"
              className="text-muted-foreground hover:text-foreground ml-auto p-1"
            >
              <Pencil className="size-3.5" />
            </button>
          )}
        </div>
        {isEditing ? (
          <div className="mt-1 flex flex-col gap-2">
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              disabled={isSaving}
              maxLength={1000}
              aria-label="Editar comentario"
              className="border-input text-foreground focus-visible:ring-ring min-h-[72px] w-full resize-none rounded-[14px] border bg-white px-3 py-2 text-[15px] focus-visible:ring-2 focus-visible:outline-none disabled:opacity-50"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={handleCancel}
                disabled={isSaving}
                className="text-muted-foreground hover:text-foreground px-2 text-sm"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving || !draft.trim()}
                className="bg-brand rounded-[10px] px-3.5 py-1.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {isSaving ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        ) : (
          <CommentBody content={comment.content} />
        )}
        {comment.photo && (
          <div className="relative mt-2 aspect-[4/3] w-full max-w-[260px] overflow-hidden rounded-xl sm:max-w-[320px] lg:max-w-[360px]">
            <Image
              src={comment.photo}
              alt={`Foto del comentario de ${comment.user.name}`}
              fill
              sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, 260px"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentList;
