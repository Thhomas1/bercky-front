"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { LocateFixed } from "lucide-react";
import type { ReportLocation } from "@/types/report";
import type { Status } from "@/types/enums";
import {
  placeTitles,
  whenOptions,
  type PublishErrors,
  type When,
} from "./publish";
import { StepIntro } from "./StepIntro";
import { TextField } from "./TextField";
import { ChoiceChips } from "./ChoiceChips";

const LocationPicker = dynamic(() => import("@/components/LocationPicker"), {
  ssr: false,
  loading: () => <div className="bg-photo h-64 animate-pulse rounded-xl" />,
});

interface StepPlaceProps {
  status: Status;
  location: ReportLocation | null;
  spotted: string;
  when: When;
  errors: PublishErrors;
  onLocation: (location: ReportLocation) => void;
  onSpotted: (value: string) => void;
  onWhen: (value: When) => void;
}

export const StepPlace = ({
  status,
  location,
  spotted,
  when,
  errors,
  onLocation,
  onSpotted,
  onWhen,
}: StepPlaceProps) => {
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState("");

  const locate = () => {
    if (!navigator.geolocation) {
      setGeoError("Tu navegador no permite ubicarte. Tocá el mapa.");
      return;
    }
    setLocating(true);
    setGeoError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        onLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        setLocating(false);
        setGeoError("No pudimos ubicarte. Tocá el mapa para marcar el lugar.");
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  };

  return (
    <>
      <StepIntro
        title={placeTitles[status]}
        text="Tocá el mapa donde pasó. Es lo que ven los vecinos en el mapa del barrio."
      />
      <div className="flex flex-col gap-2">
        <div className="relative isolate">
          <LocationPicker value={location} onChange={onLocation} />
          <button
            type="button"
            onClick={locate}
            disabled={locating}
            className="text-brand absolute right-2.5 bottom-2.5 z-[500] flex h-10 items-center gap-1.5 rounded-xl bg-white px-3 text-sm font-bold shadow-[0_4px_12px_rgba(15,27,61,0.14)] disabled:opacity-60"
          >
            <LocateFixed className="size-4" strokeWidth={2.2} />
            {locating ? "Buscando..." : "Usar mi ubicación"}
          </button>
        </div>
        {(errors.location || geoError) && (
          <p className="text-lost text-[13px] font-semibold">
            {errors.location || geoError}
          </p>
        )}
      </div>
      <TextField
        id="spotted"
        label="Esquina o referencia"
        value={spotted}
        onChange={onSpotted}
        maxLength={200}
        placeholder="Ej: 9 de Julio y Belgrano"
        hint="Así lo leen en el aviso, por ejemplo: frente a la plaza."
        error={errors.spotted}
      />
      <ChoiceChips
        label="¿Cuándo?"
        options={whenOptions}
        value={when}
        onChange={onWhen}
      />
    </>
  );
};

export default StepPlace;
