import { useState } from "react";
import bedroom from "../assets/g-bedroom.webp";
import diningRoom from "../assets/g-dining-room.webp";
import kitchen from "../assets/g-kitchen.webp";
import living from "../assets/g-living.webp";
import patio from "../assets/g-patio.webp";
import pool from "../assets/g-pool.webp";
import { Eyebrow } from "../components/Eyebrow";
import { GalleryLightbox } from "../components/GalleryLightbox";
import { Reveal } from "../components/Reveal";
import { setting } from "../content";
import { useParallax } from "../hooks/useParallax";
import { cn } from "../utils/cn";

type Tile = { src: string; alt: string; caption: string; ratio: string };

/**
 * Photographs of the residence from changeswellness.com. Three columns that
 * alternate landscape and portrait frames; the middle column sits lower and
 * drifts the opposite way on scroll, so the wall of photos seems to float.
 */
const columns: { tiles: Tile[]; speed: number; className?: string }[] = [
  {
    speed: 0.05,
    tiles: [
      {
        src: living,
        caption: setting.captions.livingSpace,
        alt: "Sunlit living room with a beige sofa, warm table lamp, and garden view",
        ratio: "md:aspect-[4/3]",
      },
      {
        src: bedroom,
        caption: setting.captions.privateRoom,
        alt: "A private bedroom with a neatly made bed, folded robe, and glass block wall",
        ratio: "md:aspect-[3/4]",
      },
    ],
  },
  {
    speed: -0.05,
    className: "md:mt-16",
    tiles: [
      {
        src: diningRoom,
        caption: setting.captions.roomToTalk,
        alt: "Quiet room with a wooden table, upholstered chairs, and fresh flowers",
        ratio: "md:aspect-[3/4]",
      },
      {
        src: pool,
        caption: setting.captions.spaceToRest,
        alt: "Swimming pool and shaded lounge chairs surrounded by tall trees",
        ratio: "md:aspect-[4/3]",
      },
    ],
  },
  {
    speed: 0.05,
    tiles: [
      {
        src: patio,
        caption: setting.captions.outdoorCorner,
        alt: "Covered patio corner with a wooden table, cushioned bench, and greenery",
        ratio: "md:aspect-[4/3]",
      },
      {
        src: kitchen,
        caption: setting.captions.meals,
        alt: "Chef's kitchen with a marble island, gas range, and fresh roses",
        ratio: "md:aspect-[3/4]",
      },
    ],
  },
];

const photos = columns.flatMap((column) => column.tiles);

function Column({
  tiles,
  speed,
  className,
  onSelect,
}: {
  tiles: Tile[];
  speed: number;
  className?: string;
  onSelect: (photo: Tile) => void;
}) {
  const drift = useParallax<HTMLDivElement>({ speed, max: 36, minWidth: 768 });

  return (
    <div ref={drift} className={cn("contents md:flex md:flex-col md:gap-5 lg:gap-6", className)}>
      {tiles.map((tile, index) => (
        <Reveal
          bare
          key={tile.src}
          delay={index * 120}
          className="img-reveal w-[76vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
        >
          <button
            type="button"
            className={cn(
              "gallery-tile img-clip relative block aspect-[4/5] w-full cursor-zoom-in bg-transparent p-0 text-left focus-visible:-outline-offset-4 focus-visible:outline-white",
              tile.ratio,
            )}
            aria-label={`View photo: ${tile.caption}`}
            aria-haspopup="dialog"
            onClick={() => onSelect(tile)}
          >
            <img src={tile.src} alt={tile.alt} loading="lazy" decoding="async" className="size-full object-cover" />
            <span aria-hidden="true" className="gallery-tile-veil" />
            <span className="gallery-tile-caption">{tile.caption}</span>
          </button>
        </Reveal>
      ))}
    </div>
  );
}

export function Setting() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section aria-labelledby="setting-title" className="overflow-hidden border-t border-line bg-cream py-20 md:py-24">
      <div className="wrap">
        <div className="mx-auto max-w-[62rem] text-center">
          <Eyebrow align="center">{setting.eyebrow}</Eyebrow>
          <Reveal as="h2" id="setting-title" delay={100} className="t-h2 mt-8 text-balance">
            {setting.title}
          </Reveal>
          <Reveal as="p" delay={200} className="mx-auto mt-8 max-w-[40rem]">
            {setting.body}
          </Reveal>
        </div>

        {/* Swipeable strip on phones; staggered three-column wall from tablet up. */}
        <div className="no-scrollbar -mx-6 mt-14 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:snap-none md:grid-cols-3 md:items-start md:gap-5 md:overflow-visible md:px-0 md:pb-10 md:pt-6 lg:gap-6">
          {columns.map((column, index) => (
            <Column key={index} {...column} onSelect={(photo) => setActiveIndex(photos.indexOf(photo))} />
          ))}
        </div>
      </div>
      {activeIndex !== null && (
        <GalleryLightbox
          photos={photos}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </section>
  );
}
