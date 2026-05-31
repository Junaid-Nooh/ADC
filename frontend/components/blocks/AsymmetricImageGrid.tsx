import Image from 'next/image';

interface AsymmetricImageGridProps {
  images: [string, string, string];
  alts?: [string, string, string];
  className?: string;
}

/**
 * Three-image asymmetric collage.
 *
 * Layout (LTR):
 *   [left portrait, offset down]  [top landscape, ¾ width, start-aligned]
 *                                 [bottom landscape, full width, taller  ]
 *
 * Fully proportional — no fixed heights — scales with container width.
 */
export default function AsymmetricImageGrid({
  images,
  alts = ['', '', ''],
  className = '',
}: AsymmetricImageGridProps) {
  return (
    <div className={`flex items-start gap-6 ${className}`}>
      <div className="w-2/5 pt-16 shrink-0">
        <div className="relative aspect-[3/4] rounded-card overflow-hidden">
          <Image src={images[0]} alt={alts[0]} fill className="object-cover" />
        </div>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        <div className="relative aspect-video w-3/4 rounded-card overflow-hidden">
          <Image src={images[1]} alt={alts[1]} fill className="object-cover" />
        </div>
        <div className="relative aspect-[4/3] rounded-card overflow-hidden">
          <Image src={images[2]} alt={alts[2]} fill className="object-cover" />
        </div>
      </div>
    </div>
  );
}
