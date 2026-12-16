import { AnimalType, Size, Status } from "@/types/enums";
import type { ReportLocation } from "@/types/report";

export type When = "hoy" | "ayer" | "dias";
export type Age = "cachorro" | "adulto" | "mayor" | "nose";

export interface PublishValues {
  status: Status;
  spotted: string;
  when: When;
  location: ReportLocation | null;
  animal_type: AnimalType;
  animal_name: string;
  animal_size: Size;
  age: Age;
  animal_breed: string;
  details: string;
}

export type PublishErrors = Partial<
  Record<keyof PublishValues | "photo", string>
>;

export const emptyValues: PublishValues = {
  status: Status.Perdido,
  spotted: "",
  when: "hoy",
  location: null,
  animal_type: AnimalType.Perro,
  animal_name: "",
  animal_size: Size.Mediano,
  age: "nose",
  animal_breed: "",
  details: "",
};

export const steps = [
  { id: "status", label: "Que paso" },
  { id: "photo", label: "Foto" },
  { id: "place", label: "Dónde y cuándo" },
  { id: "animal", label: "Sobre él/ella" },
  { id: "review", label: "Revisar" },
] as const;

export const statusOptions = [
  {
    value: Status.Perdido,
    title: "Perdí a mi mascota",
    text: "Se escapó o no volvió a casa",
  },
  {
    value: Status.Transito,
    title: "Encontré una y la tengo en casa",
    text: "La cuido hasta que aparezca su familia",
  },
  {
    value: Status.Visto,
    title: "Lo vi por ahí",
    text: "Le saqué una foto y siguió su camino",
  },
] as const;

export const placeTitles: Record<Status, string> = {
  [Status.Perdido]: "¿Dónde se perdió?",
  [Status.Transito]: "¿Dónde la encontraste?",
  [Status.Encontrado]: "¿Dónde la encontraste?",
  [Status.Visto]: "¿Dónde la viste?",
};

export const whenOptions: { value: When; label: string }[] = [
  { value: "hoy", label: "Hoy" },
  { value: "ayer", label: "Ayer" },
  { value: "dias", label: "Hace unos días" },
];

export const ageOptions: { value: Age; label: string }[] = [
  { value: "cachorro", label: "Cachorro" },
  { value: "adulto", label: "Adulto" },
  { value: "mayor", label: "Mayor" },
  { value: "nose", label: "No sé" },
];

export const typeOptions = [
  { value: AnimalType.Perro, label: "Perro" },
  { value: AnimalType.Gato, label: "Gato" },
  { value: AnimalType.Otro, label: "Otro" },
];

export const sizeOptions = [
  { value: Size.Peque, label: "Chico" },
  { value: Size.Mediano, label: "Mediano" },
  { value: Size.Grande, label: "Grande" },
];

export const quickDetails = [
  "Castrado.",
  "Tiene chip.",
  "Toma medicación.",
  "Es miedoso.",
];

const verbs: Record<Status, string> = {
  [Status.Perdido]: "Se perdió",
  [Status.Transito]: "La encontré",
  [Status.Encontrado]: "La encontré",
  [Status.Visto]: "La vi",
};

const whenWords: Record<When, string> = {
  hoy: "hoy",
  ayer: "ayer",
  dias: "hace unos días",
};

const ageSentences: Record<Age, string> = {
  cachorro: "Es cachorro.",
  adulto: "Es adulto.",
  mayor: "Es mayor.",
  nose: "",
};

export const whenLabel = (when: When) => whenWords[when];

export const buildDescription = (v: PublishValues) =>
  [
    `${verbs[v.status]} ${whenWords[v.when]}.`,
    ageSentences[v.age],
    v.details.trim(),
  ]
    .filter(Boolean)
    .join(" ");

export const validateStep = (step: number, v: PublishValues): PublishErrors => {
  const errors: PublishErrors = {};
  if (step === 2) {
    if (!v.location) errors.location = "Tocá el mapa para marcar el lugar";
    if (!v.spotted.trim()) errors.spotted = "Contanos una esquina o referencia";
    else if (v.spotted.length > 200) errors.spotted = "Usá menos de 200 letras";
  }
  if (step === 3) {
    if (v.animal_name.length > 100)
      errors.animal_name = "Es un nombre muy largo";
    if (v.animal_breed.length > 100)
      errors.animal_breed = "Usá menos de 100 letras";
    if (v.details.length > 1800) errors.details = "Usá menos de 1800 letras";
  }
  return errors;
};

export const buildFormData = (v: PublishValues, photo: File | null) => {
  const data = new FormData();
  data.append("status", v.status);
  data.append("istransit", String(v.status === Status.Transito));
  data.append("zonereport", v.spotted.trim());
  data.append("spotted", v.spotted.trim());
  data.append("description", buildDescription(v));
  if (v.location) {
    data.append("lat", String(v.location.lat));
    data.append("lng", String(v.location.lng));
  }
  data.append("animal_name", v.animal_name.trim() || "desconocido");
  data.append("animal_type", v.animal_type);
  data.append("animal_breed", v.animal_breed.trim() || "desconocida");
  data.append("animal_size", v.animal_size);
  data.append("animal_age", "1");
  if (photo) data.append("imageFile", photo);
  return data;
};

const DRAFT_KEY = "bercky-borrador-aviso";

export const loadDraft = (): PublishValues => {
  if (typeof window === "undefined") return emptyValues;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? { ...emptyValues, ...JSON.parse(raw) } : emptyValues;
  } catch {
    return emptyValues;
  }
};

export const saveDraft = (v: PublishValues) => {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(v));
  } catch {}
};

export const clearDraft = () => {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {}
};
