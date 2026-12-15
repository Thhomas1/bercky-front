import { Status } from "@/types/enums";
import type { Animal } from "@/types/animal";
import type { Comment } from "@/types/comment";
import type { Report, ReportDetail } from "@/types/report";

export const timeAgo = (date: string) => {
  const minutes = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
  if (Number.isNaN(minutes) || minutes < 0) return "";
  if (minutes < 60) return `hace ${Math.max(minutes, 1)} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `hace ${hours}hs`;
  const days = Math.floor(hours / 24);
  if (days >= 30) return "hace más de un mes";
  const rest = hours % 24;
  return rest ? `hace ${days}d ${rest}hs` : `hace ${days}d`;
};

export const joinPlace = (spotted?: string | null, zone?: string | null) => {
  const a = spotted?.trim() ?? "";
  const b = zone?.trim() ?? "";
  const la = a.toLowerCase();
  const lb = b.toLowerCase();
  if (!lb || la.includes(lb)) return a;
  if (!la || lb.includes(la)) return b;
  return `${a}, ${b}`;
};

const unknownValues = ["", "-", "desconocido", "desconocida", "sin nombre"];

export const isKnown = (value?: string | null): value is string =>
  !!value && !unknownValues.includes(value.trim().toLowerCase());

export const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

const typeWords: Record<
  string,
  { noun: string; article: string; yours: string }
> = {
  perro: { noun: "perro", article: "este", yours: "tuyo" },
  gato: { noun: "gato", article: "este", yours: "tuyo" },
  loro: { noun: "loro", article: "este", yours: "tuyo" },
  conejo: { noun: "conejo", article: "este", yours: "tuyo" },
  hamster: { noun: "hámster", article: "este", yours: "tuyo" },
  tortuga: { noun: "tortuga", article: "esta", yours: "tuya" },
};

const wordsFor = (type?: string) =>
  typeWords[type ?? ""] ?? { noun: "animal", article: "este", yours: "tuyo" };

const sizeNames: Record<string, string> = {
  peque: "chico",
  mediano: "mediano",
  grande: "grande",
};

export const reportStatus = (report: ReportDetail): Status =>
  (report.animal?.status as Status) ||
  (report.istransit ? Status.Transito : Status.Perdido);

export const animalLabel = (animal?: Animal) => {
  if (isKnown(animal?.name)) return animal.name;
  return capitalize(wordsFor(animal?.type).noun);
};

export const describeAnimal = (animal?: Animal) => {
  if (!animal) return "";
  const kind = [capitalize(wordsFor(animal.type).noun), animal.breed]
    .filter(isKnown)
    .join(" ");
  const parts = [kind, sizeNames[animal.size]];
  if (animal.age > 1 && animal.age <= 30) parts.push(`${animal.age} años`);
  return parts.filter(Boolean).join(", ");
};

export const headline = (status: Status, animal?: Animal) => {
  const { noun, article, yours } = wordsFor(animal?.type);
  const name = isKnown(animal?.name) ? animal.name : null;
  if (status === Status.Perdido)
    return name ? `Se busca a ${name}` : `Se busca ${article} ${noun}`;
  if (status === Status.Transito)
    return name
      ? `${name} busca a su familia`
      : `${capitalize(article)} ${noun} busca a su familia`;
  if (status === Status.Encontrado)
    return name
      ? `${name} volvió a casa`
      : `${capitalize(article)} ${noun} volvió a casa`;
  return `¿Es ${yours} ${article} ${noun}?`;
};

export const originLabel = (status: Status) =>
  status === Status.Perdido
    ? "Se perdió en"
    : status === Status.Visto
      ? "Lo vieron en"
      : "Lo encontraron en";

export const isSighting = (comment: Comment) => comment.kind === "avistamiento";

export const reportUrl = (id: number) =>
  typeof window === "undefined"
    ? `/report/${id}`
    : `${window.location.origin}/report/${id}`;

export const listStatus = (report: Report): Status =>
  report.status ?? (report.istransit ? Status.Transito : Status.Perdido);

export const listName = (report: Report) =>
  (isKnown(report.animal_name) && report.animal_name) ||
  (report.animal_type
    ? `${capitalize(report.animal_type)} sin nombre`
    : `Mascota #${report.animal_id}`);

export const hasPhoto = (photo?: string | null): photo is string =>
  !!photo && photo.startsWith("http");

export const hasLocation = (
  report: Report,
): report is Report & { lat: number; lng: number } =>
  typeof report.lat === "number" && typeof report.lng === "number";

export const isWithinDays = (date: string, days: number) =>
  Date.now() - new Date(date).getTime() <= days * 86400000;
