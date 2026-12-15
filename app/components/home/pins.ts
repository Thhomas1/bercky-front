import { AnimalType, Status } from "@/types/enums";

export const pinColors: Record<Status, string> = {
  [Status.Perdido]: "#DC2626",
  [Status.Transito]: "#EAB308",
  [Status.Encontrado]: "#16A34A",
  [Status.Visto]: "#7C3AED",
};

const shapes: Record<string, { body: string; eyes: [number, number][] }> = {
  [AnimalType.Gato]: {
    body: "M5 3.5 9.2 7.4h5.6L19 3.5v9.3c0 4.1-3.1 7.2-7 7.2s-7-3.1-7-7.2Z",
    eyes: [
      [9.3, 12.2],
      [14.7, 12.2],
    ],
  },
  [AnimalType.Perro]: {
    body: "M12 5.6c1.6 0 3 .4 4.2 1.2.7-.6 1.6-.9 2.5-.8 1.7.4 2.7 2.6 2.2 5.2-.3 1.5-1.2 2.1-2 1.8.1 3.9-3 7-6.9 7s-7-3.1-6.9-7c-.8.3-1.7-.3-2-1.8-.5-2.6.5-4.8 2.2-5.2.9-.1 1.8.2 2.5.8 1.2-.8 2.6-1.2 4.2-1.2Z",
    eyes: [
      [9.4, 12],
      [14.6, 12],
    ],
  },
};

const paw = {
  pad: "M12 11c3 0 5.6 2.8 5.6 5.4 0 2-1.5 2.9-3 2.4-1-.3-1.7-.7-2.6-.7s-1.6.4-2.6.7c-1.5.5-3-.4-3-2.4C6.4 13.8 9 11 12 11Z",
  toes: [
    [6.2, 9.4, 1.9, 2.3],
    [9.6, 5.9, 2, 2.5],
    [14.4, 5.9, 2, 2.5],
    [17.8, 9.4, 1.9, 2.3],
  ] as [number, number, number, number][],
};

export const pinSvg = (
  status: Status,
  type: string | null | undefined,
  size: number,
  selected: boolean,
) => {
  const color = pinColors[status];
  const shape = type ? shapes[type] : undefined;
  const shadow = `filter:drop-shadow(0 3px 4px rgba(15,27,61,${selected ? 0.45 : 0.28}))`;
  const outline = `stroke="#fff" stroke-width="${selected ? 2.2 : 1.8}" stroke-linejoin="round" paint-order="stroke"`;
  const inner = shape
    ? `<path d="${shape.body}" fill="${color}" ${outline}/>${shape.eyes
        .map(
          ([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="1.25" fill="#fff"/>`,
        )
        .join("")}`
    : `<path d="${paw.pad}" fill="${color}" ${outline}/>${paw.toes
        .map(
          ([cx, cy, rx, ry]) =>
            `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}" ${outline}/>`,
        )
        .join("")}`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display:block;overflow:visible;${shadow}">${inner}</svg>`;
};
