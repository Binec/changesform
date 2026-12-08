import { useState } from "react";
import sealFallback from "../assets/legitscript-seal.webp";
import { Reveal } from "../components/Reveal";
import { insurers } from "../data/insurers";
import { LEGITSCRIPT_SEAL_URL, LEGITSCRIPT_URL } from "../lib/links";

/** Logos sit a little smaller here than in the insurance section. */
const STRIP_SCALE = 0.78;

/** Enough repeats that the drifting track always fills the widest screens. */
const REPEATS = [0, 1, 2, 3];

/**
 * Trust strip in the site's cream band, built only from marks the center
 * already publishes: its LegitScript seal and the insurers it works with.
 * No wording is added.
 */
export function TrustStrip() {
  const [sealSrc, setSealSrc] = useState(LEGITSCRIPT_SEAL_URL);

  return (
    <div className="border-b border-brown/20 bg-cream">
      <Reveal className="wrap flex items-center gap-5 py-3 md:gap-9">
        {/* Same embed as the main site's footer; falls back to a bundled copy offline. */}
        <a
          href={LEGITSCRIPT_URL}
          target="_blank"
          rel="noopener"
          title="Verify LegitScript Approval for www.changeswellness.com"
          className="shrink-0"
        >
          <img
            src={sealSrc}
            onError={() => setSealSrc(sealFallback)}
            alt="Verify Approval for www.changeswellness.com"
            width={52}
            height={56}
            className="h-14 w-[52px] object-contain"
          />
        </a>

        <span aria-hidden="true" className="h-9 w-px shrink-0 bg-brown/30" />

        <div className="marquee-wrap fade-x min-w-0 flex-1 overflow-hidden">
          <ul className="marquee flex w-max items-center">
            {REPEATS.map((repeat) =>
              insurers.map((insurer) => (
                <li
                  key={`${insurer.alt}-${repeat}`}
                  aria-hidden={repeat > 0 || undefined}
                  className="shrink-0 pr-12 md:pr-[72px]"
                >
                  <img
                    src={insurer.src}
                    alt={repeat > 0 ? "" : insurer.alt}
                    style={{ height: Math.round(insurer.height * STRIP_SCALE) }}
                    className="ins-logo"
                  />
                </li>
              )),
            )}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
