"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo } from "react";
import {
  CircleMarker,
  MapContainer,
  Marker,
  TileLayer,
  useMap,
} from "react-leaflet";
import type { Report } from "@/types/report";
import { Status } from "@/types/enums";
import { listName, listStatus } from "@/lib/report";
import { pinSvg } from "./pins";

type Point = Report & { lat: number; lng: number };

const BERNAL: [number, number] = [-34.709, -58.28];

const pin = (
  status: Status,
  type: string | null | undefined,
  selected: boolean,
) => {
  const size = selected ? 46 : 34;
  return L.divIcon({
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size * 0.86],
    html: pinSvg(status, type, size, selected),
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

const FlyTo = ({ to }: { to?: [number, number] }) => {
  const map = useMap();

  useEffect(() => {
    if (to) map.flyTo(to, 16, { duration: 0.8 });
  }, [map, to]);

  return null;
};

interface NeighborhoodMapProps {
  points: Point[];
  selectedId?: number;
  onSelect: (id: number) => void;
  lockOnTouch?: boolean;
  wheelZoom?: boolean;
  controls?: boolean;
  me?: [number, number];
  className?: string;
}

export default function NeighborhoodMap({
  points,
  selectedId,
  onSelect,
  lockOnTouch = false,
  wheelZoom = false,
  controls = true,
  me,
  className = "",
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
      scrollWheelZoom={wheelZoom}
      zoomControl={controls}
      dragging={!(lockOnTouch && coarse)}
      className={`h-full w-full [&_.leaflet-tile-pane]:brightness-105 [&_.leaflet-tile-pane]:saturate-[.45] ${className}`}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitToPoints points={points} />
      <FollowSelection point={selected} />
      <FlyTo to={me} />
      {me && (
        <CircleMarker
          center={me}
          radius={8}
          pathOptions={{
            color: "#fff",
            weight: 3,
            fillColor: "#2563EB",
            fillOpacity: 1,
          }}
        />
      )}
      {points.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={pin(listStatus(p), p.animal_type, p.id === selectedId)}
          zIndexOffset={p.id === selectedId ? 1000 : 0}
          title={listName(p)}
          eventHandlers={{ click: () => onSelect(p.id) }}
        />
      ))}
    </MapContainer>
  );
}
