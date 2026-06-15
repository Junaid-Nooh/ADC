'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export interface MapOffice {
  id: string;
  name: string;
  address: string;
  lng: number;
  lat: number;
}

interface ContactMapProps {
  offices: MapOffice[];
  ariaLabel: string;
  className?: string;
}

// Custom brand-coloured SVG marker. Uses CSS custom properties via style= (not
// fill= attribute) so the browser resolves --color-brand and --color-surface.
function makeIcon(active: boolean) {
  const size = active ? 32 : 26;
  const opacity = active ? 1 : 0.8;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
    <circle cx="16" cy="16" r="14" style="fill:var(--color-brand);fill-opacity:${opacity};stroke:var(--color-surface);stroke-width:3"/>
    <circle cx="16" cy="16" r="5" style="fill:var(--color-surface)"/>
  </svg>`;
  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2 + 4)],
  });
}

// Fits the map to all markers once on mount — not on every re-render.
function FitBounds({ offices }: { offices: MapOffice[] }) {
  const map = useMap();
  useEffect(() => {
    if (offices.length > 1) {
      const bounds = L.latLngBounds(offices.map((o) => [o.lat, o.lng] as [number, number]));
      map.fitBounds(bounds, { padding: [48, 48] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional mount-only; offices is stable from props
  }, []);
  return null;
}

export default function ContactMap({ offices, ariaLabel, className = '' }: ContactMapProps) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div role="region" aria-label={ariaLabel} className={`overflow-hidden rounded-media ${className}`}>
      <MapContainer
        center={[24.05, 54.6]}
        zoom={7}
        scrollWheelZoom={false}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        <FitBounds offices={offices} />

        {offices.map((office) => (
          <Marker
            key={office.id}
            position={[office.lat, office.lng]}
            icon={makeIcon(selected === office.id)}
            eventHandlers={{ click: () => setSelected(office.id) }}
          >
            <Popup eventHandlers={{ remove: () => setSelected(null) }}>
              <p className="text-body-sm font-medium text-foreground">{office.name}</p>
              <p className="mt-1 text-body-sm text-foreground-muted whitespace-pre-line">{office.address}</p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
