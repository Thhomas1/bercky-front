import Image from "next/image";
import { ChevronLeft, MapPin, Pencil } from "lucide-react";

interface ProfileBandProps {
  name: string;
  lastname?: string | null;
  photo?: string | null;
  zone?: string | null;
  stats: { value: number; label: string; highlight?: boolean }[];
  onEdit?: () => void;
  onBack?: () => void;
}

const STREETS =
  "M-100 260 1500 -200M-100 460 1500 0M-100 660 1500 200M120 -50 360 900M420 -50 660 900M720 -50 960 900M1020 -50 1260 900M1320 -50 1560 900";

export const ProfileBand = ({
  name,
  lastname,
  photo,
  zone,
  stats,
  onEdit,
  onBack,
}: ProfileBandProps) => {
  const fullName = [name, lastname].filter(Boolean).join(" ");

  return (
    <section className="bg-brand relative isolate overflow-hidden text-white">
      <svg
        viewBox="0 0 1400 400"
        preserveAspectRatio="xMaxYMid slice"
        className="absolute inset-0 -z-10 size-full"
        aria-hidden="true"
      >
        <path d={STREETS} stroke="#fff" strokeOpacity="0.09" strokeWidth="14" />
        <path
          d="M-100 380 1500 0"
          stroke="#fff"
          strokeOpacity="0.22"
          strokeWidth="6"
          strokeDasharray="20 12"
        />
      </svg>
      <div className="mx-auto flex max-w-5xl flex-col gap-5 px-5 pt-7 pb-8 sm:gap-7 sm:px-8 sm:pt-11 sm:pb-11">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="-mb-1 flex items-center gap-1 self-start text-[15px] font-semibold text-[#C5D0EC] hover:text-white"
          >
            <ChevronLeft className="size-[18px]" strokeWidth={2.2} />
            Volver
          </button>
        )}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span className="font-display text-brand relative flex size-18 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-[#FFCF85] text-[30px] font-black sm:size-24 sm:text-4xl">
            {photo ? (
              <Image
                src={photo}
                alt={`Foto de ${fullName}`}
                fill
                sizes="96px"
                className="object-cover"
              />
            ) : (
              name.charAt(0).toUpperCase()
            )}
          </span>
          <div className="flex min-w-0 flex-[1_1_180px] flex-col gap-1">
            <h1 className="font-display truncate text-[30px] leading-none font-black tracking-[-0.03em] capitalize sm:text-5xl">
              {fullName}
            </h1>
            <span className="flex items-center gap-1.5 text-[15px] text-[#C5D0EC] sm:text-[17px]">
              <MapPin className="size-4" strokeWidth={2.2} />
              Vecino de {zone?.trim() || "Bernal"}
            </span>
          </div>
          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="flex h-11 shrink-0 items-center gap-2 rounded-[14px] border-[1.5px] border-white/35 bg-white/12 px-4 text-[15px] font-bold transition-colors hover:bg-white/20"
            >
              <Pencil className="size-4" strokeWidth={2.2} />
              Editar perfil
            </button>
          )}
        </div>
        <div
          className={`grid gap-2.5 ${stats.length > 2 ? "max-w-xl grid-cols-3" : "max-w-md grid-cols-2"}`}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col rounded-2xl bg-white/10 px-3.5 py-3"
            >
              <span
                className={`font-display text-[28px] leading-tight font-black tabular-nums ${
                  stat.highlight ? "text-[#FFCF85]" : ""
                }`}
              >
                {stat.value}
              </span>
              <span className="text-[13px] text-[#C5D0EC]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProfileBand;
