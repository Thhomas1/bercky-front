"use client";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  useMap,
  useMapEvents,
} from "react-leaflet";
import type { ReportLocation } from "@/types/report";

// Bernal, default center when there is no point yet
const DEFAULT_CENTER: [number, number] = [-34.709, -58.28];

interface LocationPickerProps {
  value: ReportLocation | null;
  onChange: (location: ReportLocation) => void;
}

const ClickHandler = ({ onChange }: Pick<LocationPickerProps, "onChange">) => {
  useMapEvents({
    click: (e) => onChange({ lat: e.latlng.lat, lng: e.latlng.lng }),
  });
  return null;
};

const FollowValue = ({ value }: { value: ReportLocation | null }) => {
  const map = useMap();
  useEffect(() => {
    if (value && !map.getBounds().contains([value.lat, value.lng]))
      map.setView([value.lat, value.lng], Math.max(map.getZoom(), 16));
  }, [map, value]);
  return null;
};

export default function LocationPicker({
  value,
  onChange,
}: LocationPickerProps) {
  return (
    <div className="border-input h-64 overflow-hidden rounded-xl border">
      <MapContainer
        center={value ? [value.lat, value.lng] : DEFAULT_CENTER}
        zoom={15}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ClickHandler onChange={onChange} />
        <FollowValue value={value} />
        {value && <CircleMarker center={[value.lat, value.lng]} radius={10} />}
      </MapContainer>
    </div>
  );
}
