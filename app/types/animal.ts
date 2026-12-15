import { Status } from "./enums";

export interface Animal {
  id: number;
  name: string;
  breed: string;
  size: string;
  status: string;
  type: string;
  age: number;
}
export const statusStyles: Record<Status, string> = {
  [Status.Perdido]: "bg-lost-soft text-lost",
  [Status.Encontrado]: "bg-found-soft text-found",
  [Status.Transito]: "bg-transit-soft text-transit",
  [Status.Visto]: "bg-[#F3EFFE] text-[#6D28D9]",
};

export const statusNames: Record<Status, string> = {
  [Status.Perdido]: "Perdido",
  [Status.Encontrado]: "Encontrado",
  [Status.Transito]: "En tránsito",
  [Status.Visto]: "Visto",
};

export const statusLabels: Record<Status, string> = {
  [Status.Perdido]: "Perdí mi mascota",
  [Status.Transito]: "La tengo en tránsito",
  [Status.Encontrado]: "Encontré a mi mascota",
  [Status.Visto]: "Lo vi por ahí",
};
