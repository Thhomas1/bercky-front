"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo } from "react";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { listName, listStatus } from "@/lib/report";

type Point = Report & { lat: number; lng: number };

const BERNAL: [number, number] = [-34.709, -58.28];

const tone: Record<Status, string> = {
  [Status.Perdido]: "var(--lost)",
  [Status.Encontrado]: "var(--found)",
  [Status.Transito]: "var(--transit)",
};

const pin = (status: Status, selected: boolean) => {
  const size = selected ? 46 : 34;
  return L.divIcon({
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size * 0.94],
    html: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" style="display:block;overflow:visible;filter:drop-shadow(0 3px 4px rgba(15,27,61,${selected ? 0.4 : 0.25}))"><path d="M12 22.5s-7.5-6.7-7.5-12.6a7.5 7.5 0 0 1 15 0c0 5.9-7.5 12.6-7.5 12.6Z" fill="${tone[status]}" stroke="#fff" stroke-width="1.6"/><circle cx="12" cy="10" r="2.8" fill="#fff"/></svg>`,
  });
};

const FitToPoints = ({ points }: { points: Point[] }) => {
  const map = useMap();
  const key = points.map((p) => p.id).join(",");

  useEffect(() => {
    if (!points.length) return;
    if (points.length === 1) {
      map.setView([points[0].lat, points[0].lng], 16);
      return;
    }
    map.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lng])), {
      padding: [48, 48],
      maxZoom: 16,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, key]);

  return null;
};

const FollowSelection = ({ point }: { point?: Point }) => {
  const map = useMap();

  useEffect(() => {
    if (!point) return;
    const inView = map.getBounds().pad(-0.15).contains([point.lat, point.lng]);
    if (!inView) map.panTo([point.lat, point.lng], { animate: true });
  }, [map, point]);

  return null;
};

interface NeighborhoodMapProps {
  points: Point[];
  selectedId?: number;
  onSelect: (id: number) => void;
  lockOnTouch?: boolean;
}

export default function NeighborhoodMap({
  points,
  selectedId,
  onSelect,
  lockOnTouch = false,
}: NeighborhoodMapProps) {
  const selected = points.find((p) => p.id === selectedId);
  const coarse = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches,
    [],
  );

  return (
    <MapContainer
      center={BERNAL}
      zoom={15}
      scrollWheelZoom={false}
      dragging={!(lockOnTouch && coarse)}
      className="h-full w-full [&_.leaflet-tile-pane]:brightness-105 [&_.leaflet-tile-pane]:saturate-[.45]"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitToPoints points={points} />
      <FollowSelection point={selected} />
      {points.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={pin(listStatus(p), p.id === selectedId)}
          zIndexOffset={p.id === selectedId ? 1000 : 0}
          title={listName(p)}
          eventHandlers={{ click: () => onSelect(p.id) }}
        />
      ))}
    </MapContainer>
  );
}
