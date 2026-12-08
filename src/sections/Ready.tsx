import { Clock, House, ShieldCheck, type LucideIcon } from "lucide-react";
import { Eyebrow } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { RichText, type InlineLink } from "../components/RichText";
import { ready } from "../content";
import { INSURANCE_URL, PHONE_HREF } from "../lib/links";
import { delay, phase } from "../lib/motion";

/** One mark per assurance, in the order they appear in the copy. */
const icons: LucideIcon[] = [Clock, ShieldCheck, House];

/** Phrases already in the copy that become the section's two actions. */
const links: InlineLink[] = [
  { match: "speak with us", href: PHONE_HREF },
  { match: "send us your insurance details", href: INSURANCE_URL },
];

const RIPPLES = [0, 1, 2, 3];

/** Closing section on the brand brown, with rings widening like still water. */
export function Ready() {
  // The closing line holds three short assurances; each keeps its own period.
  const assurances = ready.assurances.match(/[^.]+\./g)?.map((line) => line.trim()) ?? [ready.assurances];
  const [lead, ...rest] = ready.body;

  return (
    <section
      aria-labelledby="ready-title"
      className="relative isolate overflow-hidden bg-brown py-24 text-white md:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.08),transparent_62%)]" />
        <div className="absolute left-1/2 top-1/2 size-[min(72rem,170vw)] -translate-x-1/2 -translate-y-1/2">
          {RIPPLES.map((ring) => (
            <span
              key={ring}
              className="anim-ripple absolute inset-0 rounded-full border border-white/30 opacity-0"
              style={phase(ring * -4)}
            />
          ))}
        </div>
      </div>

      <div className="wrap text-center">
        <Eyebrow tone="light" align="center">
          {ready.eyebrow}
        </Eyebrow>
        <Reveal as="h2" id="ready-title" delay={100} className="t-h2 mx-auto mt-8 max-w-[19ch] text-balance">
          {ready.title}
        </Reveal>
        <Reveal as="p" delay={200} className="mx-auto mt-8 max-w-[44rem] text-[17px] md:text-[18px]">
          <RichText text={lead} links={links} />
        </Reveal>
        {rest.map((paragraph) => (
          <Reveal as="p" key={paragraph} delay={280} className="mx-auto mt-5 max-w-[44rem]">
            {paragraph}
          </Reveal>
        ))}

        <Reveal bare className="mx-auto mt-14 max-w-[62rem]">
          <span aria-hidden="true" className="rule text-white/40" />
          <ul className="flex flex-col items-center justify-center gap-x-12 gap-y-5 pt-8 lg:flex-row">
            {assurances.map((line, index) => {
              const Icon = icons[index];
              return (
                <li key={line} className="reveal-in t-eyebrow flex items-center gap-3" style={delay(200 + index * 160)}>
                  <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.25} />
                  {line}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
