'use client';

import dynamic from 'next/dynamic';
import type { MapOffice } from './ContactMap';

// Leaflet touches `window` at import time — must never run on the server.
// ssr:false is only valid inside a client component, hence this thin loader.
const ContactMap = dynamic(() => import('./ContactMap'), {
  ssr: false,
  loading: () => <div className="h-full w-full rounded-media bg-surface-muted" aria-hidden="true" />,
});

interface ContactMapLoaderProps {
  offices: MapOffice[];
  ariaLabel: string;
  className?: string;
}

export default function ContactMapLoader(props: ContactMapLoaderProps) {
  return <ContactMap {...props} />;
}
