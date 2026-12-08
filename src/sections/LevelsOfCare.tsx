import { Check, House, Pill, Route, Stethoscope, type LucideIcon } from "lucide-react";
import { Eyebrow, Hairline } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { levels } from "../content";
import { phase } from "../lib/motion";
import { cn } from "../utils/cn";

/** One mark per level, in the order the levels appear in the copy. */
const icons: LucideIcon[] = [Stethoscope, House, Pill, Route];

/** The site's two-by-two divided grid, one cell per level of care. */
export function LevelsOfCare() {
  return (
    <section aria-labelledby="levels-title" className="border-t border-line bg-cream py-20 md:py-24">
      <div className="wrap">
        <Eyebrow>{levels.eyebrow}</Eyebrow>
        <Hairline className="mt-6" />

        <div className="mt-10 grid gap-y-8 lg:grid-cols-12 lg:gap-x-14">
          <Reveal as="h2" id="levels-title" className="t-h2 text-balance lg:col-span-6">
            {levels.title}
          </Reveal>
          <Reveal as="p" delay={150} className="max-w-[44rem] lg:col-span-6 lg:pt-3">
            {levels.body}
          </Reveal>
        </div>

        <ul className="mt-14 grid border-t border-brown/40 md:grid-cols-2">
          {levels.items.map((level, index) => {
            const Icon = icons[index];
            return (
              <li
                key={level.name}
                className={cn(
                  "border-b border-brown/40 py-10 md:py-12",
                  index % 2 === 0 ? "md:border-r md:pr-10 lg:pr-14" : "md:pl-10 lg:pl-14",
                )}
              >
                <Reveal delay={(index % 2) * 150}>
                  <Icon
                    aria-hidden="true"
                    className="anim-float size-6 text-amber"
                    strokeWidth={1.25}
                    style={phase(index * -2.2)}
                  />

                  <h3 className="t-h3-lg mt-6">{level.name}</h3>
                  <p className="mt-4 max-w-[36rem]">{level.body}</p>

                  {/* Side by side only where each list has room to breathe. */}
                  <div className="mt-8 grid gap-8 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                    <div>
                      <p className="t-eyebrow text-amber">{level.receiveLabel}</p>
                      <ul className="mt-4 space-y-3">
                        {level.receive.map((item) => (
                          <li key={item} className="flex gap-3">
                            <Check aria-hidden="true" className="mt-[5px] size-4 shrink-0 text-sage" strokeWidth={1.5} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="t-eyebrow text-amber">{level.fitLabel}</p>
                      <ul className="mt-4 space-y-3">
                        {level.fit.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[11px] size-[5px] shrink-0 rounded-full bg-brown/60" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
