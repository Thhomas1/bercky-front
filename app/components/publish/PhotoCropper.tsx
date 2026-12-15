"use client";

import { useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Minus, Move, Plus } from "lucide-react";

const OUTPUT = 1600;

const cropToFile = async (src: string, area: Area, name: string) => {
  const image = new window.Image();
  image.src = src;
  await image.decode();
  const size = Math.min(OUTPUT, Math.round(area.width));
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  canvas
    .getContext("2d")
    ?.drawImage(
      image,
      area.x,
      area.y,
      area.width,
      area.height,
      0,
      0,
      size,
      size,
    );
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.9),
  );
  if (!blob) throw new Error("No pudimos recortar la foto");
  return new File([blob], name.replace(/\.\w+$/, "") + ".jpg", {
    type: "image/jpeg",
  });
};

interface PhotoCropperProps {
  src: string;
  name: string;
  onDone: (file: File) => void;
  onCancel: () => void;
}

export const PhotoCropper = ({
  src,
  name,
  onDone,
  onCancel,
}: PhotoCropperProps) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!area) return;
    setSaving(true);
    try {
      onDone(await cropToFile(src, area, name));
    } finally {
      setSaving(false);
    }
  };

  const nudge = (delta: number) =>
    setZoom((z) => Math.min(3, Math.max(1, +(z + delta).toFixed(2))));

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-foreground relative aspect-square w-full overflow-hidden rounded-[22px]">
        <Cropper
          image={src}
          crop={crop}
          zoom={zoom}
          aspect={1}
          maxZoom={3}
          showGrid={false}
          objectFit="cover"
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={(_, pixels) => setArea(pixels)}
        />
        <span className="pointer-events-none absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#0F1B3D]/75 px-3 py-1.5 text-xs font-semibold text-white">
          <Move className="size-3.5" />
          Arrastrá para acomodarla
        </span>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => nudge(-0.2)}
          aria-label="Alejar"
          className="bg-brand-soft text-brand flex size-10 shrink-0 items-center justify-center rounded-xl"
        >
          <Minus className="size-4" />
        </button>
        <input
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          aria-label="Zoom"
          className="accent-brand h-2 flex-1"
        />
        <button
          type="button"
          onClick={() => nudge(0.2)}
          aria-label="Acercar"
          className="bg-brand-soft text-brand flex size-10 shrink-0 items-center justify-center rounded-xl"
        >
          <Plus className="size-4" />
        </button>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="border-input text-foreground flex h-11 flex-1 items-center justify-center rounded-xl border-[1.5px] text-[15px] font-semibold"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={save}
          disabled={!area || saving}
          className="bg-brand flex h-11 flex-1 items-center justify-center rounded-xl text-[15px] font-bold text-white disabled:opacity-60"
        >
          {saving ? "Guardando..." : "Usar esta foto"}
        </button>
      </div>
    </div>
  );
};

export default PhotoCropper;
