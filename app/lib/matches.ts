import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { listStatus } from "@/lib/report";

export const MATCH_PREFIX = "🔗 Posible coincidencia";

const DAY = 86400000;

type Point = { lat: number; lng: number };

export interface MatchTarget {
  id: number;
  status: Status;
  type?: string | null;
  createdat: string;
  location: Point | null;
}

export interface Match {
  report: Report;
  meters: number | null;
}

const distance = (a: Point, b: Point) => {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 6371000 * 2 * Math.asin(Math.sqrt(h));
};

export const matchCounterparts = (status: Status) =>
  status === Status.Perdido
    ? [Status.Visto, Status.Transito]
    : status === Status.Visto || status === Status.Transito
      ? [Status.Perdido]
      : [];

export const findMatches = (
  target: MatchTarget,
  reports: Report[],
  limit = 4,
): Match[] => {
  const wanted = matchCounterparts(target.status);
  if (!wanted.length) return [];
  const own = new Date(target.createdat).getTime();
  const lostFirst = target.status !== Status.Perdido;

  return reports
    .filter((r) => r.id !== target.id)
    .filter((r) => wanted.includes(listStatus(r)))
    .filter(
      (r) => !target.type || !r.animal_type || r.animal_type === target.type,
    )
    .filter((r) => {
      const at = new Date(r.createdat).getTime();
      if (Math.abs(at - own) > 30 * DAY) return false;
      return lostFirst ? at <= own + DAY : at >= own - DAY;
    })
    .map((r) => ({
      report: r,
      meters:
        target.location && r.lat != null && r.lng != null
          ? distance(target.location, { lat: r.lat, lng: r.lng })
          : null,
    }))
    .sort((a, b) => {
      if (a.meters != null && b.meters != null) return a.meters - b.meters;
      if (a.meters != null) return -1;
      if (b.meters != null) return 1;
      return (
        Math.abs(new Date(a.report.createdat).getTime() - own) -
        Math.abs(new Date(b.report.createdat).getTime() - own)
      );
    })
    .slice(0, limit);
};

export const distanceLabel = (meters: number | null) => {
  if (meters == null) return null;
  if (meters < 1000) {
    const blocks = Math.max(1, Math.round(meters / 100));
    return blocks === 1 ? "a 1 cuadra" : `a ${blocks} cuadras`;
  }
  return `a ${(meters / 1000).toFixed(1).replace(".", ",")} km`;
};

export const matchLink = (content: string) => {
  const found = content.match(/\/report\/(\d+)/);
  return found ? Number(found[1]) : null;
};
