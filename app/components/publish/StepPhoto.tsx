"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Camera, Check, Crop, RefreshCw, Trash2 } from "lucide-react";
import { ACCEPTED_IMAGE_TYPES } from "@/lib/utils";
import { StepIntro } from "./StepIntro";
import { PhotoCropper } from "./PhotoCropper";

const tips = [
  "De cuerpo entero y con la cara visible",
  "Con buena luz, sin filtros",
  "Que se vean manchas, collar o señas",
];

interface StepPhotoProps {
  preview: string | null;
  error?: string;
  onPick: (file: File | null) => void;
  onSkip: () => void;
}

export const StepPhoto = ({
  preview,
  error,
  onPick,
  onSkip,
}: StepPhotoProps) => {
  const input = useRef<HTMLInputElement>(null);
  const open = () => input.current?.click();
  const [editing, setEditing] = useState<{ src: string; name: string } | null>(
    null,
  );
  const [original, setOriginal] = useState<{
    src: string;
    name: string;
  } | null>(null);

  useEffect(
    () => () => {
      if (original) URL.revokeObjectURL(original.src);
    },
    [original],
  );

  const choose = (file: File | null) => {
    if (!file || !ACCEPTED_IMAGE_TYPES.split(",").includes(file.type)) {
      onPick(file);
      return;
    }
    const next = { src: URL.createObjectURL(file), name: file.name };
    setOriginal(next);
    setEditing(next);
  };

  return (
    <>
      <StepIntro
        title="Una buena foto"
        text="Es lo que más ayuda a que la reconozcan. Si no tenés una ahora, la podés subir después."
      />
      <input
        ref={input}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES}
        className="sr-only"
        aria-label="Elegir foto"
        onChange={(e) => {
          choose(e.target.files?.[0] ?? null);
          e.target.value = "";
        }}
      />
      {editing ? (
        <PhotoCropper
          src={editing.src}
          name={editing.name}
          onDone={(file) => {
            setEditing(null);
            onPick(file);
          }}
          onCancel={() => setEditing(null)}
        />
      ) : preview ? (
        <div className="flex flex-col gap-3">
          <div className="bg-photo relative aspect-square w-full overflow-hidden rounded-[22px]">
            <Image
              src={preview}
              alt="Foto elegida"
              fill
              unoptimized
              className="object-cover"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                setEditing(original ?? { src: preview, name: "foto.jpg" })
              }
              className="bg-brand-soft text-brand flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-[15px] font-semibold"
            >
              <Crop className="size-4" />
              Ajustar
            </button>
            <button
              type="button"
              onClick={open}
              className="bg-brand-soft text-brand flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-[15px] font-semibold"
            >
              <RefreshCw className="size-4" />
              Cambiar
            </button>
            <button
              type="button"
              onClick={() => {
                setOriginal(null);
                onPick(null);
              }}
              className="text-lost flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-semibold"
            >
              <Trash2 className="size-4" />
              Quitar
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={open}
          className="bg-muted text-brand hover:bg-brand-soft flex h-[230px] flex-col items-center justify-center gap-3 rounded-[22px] border-2 border-dashed border-[#9FB3E3] transition-colors"
        >
          <span className="bg-brand flex size-16 items-center justify-center rounded-[20px] text-white">
            <Camera className="size-[30px]" strokeWidth={2} />
          </span>
          <span className="font-display text-xl font-bold">
            Sacar o subir foto
          </span>
          <span className="text-muted-foreground text-sm">
            JPG, PNG o WebP, hasta 10 MB
          </span>
        </button>
      )}
      {error && <p className="text-lost text-[13px] font-semibold">{error}</p>}
      <ul className="flex flex-col gap-2.5 text-[15px]">
        {tips.map((tip) => (
          <li key={tip} className="flex items-center gap-2.5">
            <Check
              className="text-found size-[18px] shrink-0"
              strokeWidth={2.6}
            />
            {tip}
          </li>
        ))}
      </ul>
      {!preview && !editing && (
        <button
          type="button"
          onClick={onSkip}
          className="text-brand self-center py-2 text-[15px] font-semibold"
        >
          No tengo foto ahora
        </button>
      )}
    </>
  );
};

export default StepPhoto;
