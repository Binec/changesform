import { ChevronDown, ClipboardList, DoorOpen, Phone, ShieldCheck, type LucideIcon } from "lucide-react";
import { Eyebrow } from "../components/Eyebrow";
import { PhoneIcon } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { RichText, type InlineLink } from "../components/RichText";
import { cta, how } from "../content";
import { INSURANCE_URL, PHONE_HREF, PHONE_NUMBER } from "../lib/links";
import { delay, phase } from "../lib/motion";

/** One mark per step, in the order the steps appear in the copy. */
const icons: LucideIcon[] = [Phone, ShieldCheck, ClipboardList, DoorOpen];

/** Phrases already in the copy that become tappable. */
const links: InlineLink[] = [
  { match: PHONE_NUMBER, href: PHONE_HREF },
  { match: "the insurance form", href: INSURANCE_URL },
];

/**
 * The copy's arrows between steps become a vertical line with a soft light
 * that slips downward from one step to the next.
 */
export function HowItWorks() {
  const lastStep = how.steps.length - 1;

  return (
    <section aria-labelledby="how-title" className="bg-mist py-20 md:py-24">
      <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-14">
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <Eyebrow>{how.eyebrow}</Eyebrow>
          <Reveal as="h2" id="how-title" delay={100} className="t-h2 mt-8 text-balance">
            {how.title}
          </Reveal>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          {how.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <Reveal
                as="li"
                bare
                key={step.title}
                delay={index * 140}
                className="relative grid grid-cols-[40px_1fr] gap-x-5 pb-12 last:pb-0 sm:gap-x-7"
              >
                {index < lastStep && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 left-[19.5px] top-[52px] w-px overflow-hidden bg-brown/25"
                    >
                      <span
                        className="anim-flow absolute inset-0 bg-linear-to-b from-transparent via-amber to-transparent"
                        style={phase(index * 2)}
                      />
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className="absolute bottom-[3px] left-[13px] size-[14px] text-brown/60"
                      strokeWidth={1.25}
                    />
                  </>
                )}

                <Icon
                  aria-hidden="true"
                  className="reveal-in mx-auto mt-3.5 size-6 text-amber"
                  strokeWidth={1.25}
                />

                <div className="reveal-in pt-3" style={delay(index * 140 + 120)}>
                  <h3 className="t-h3">{step.title}</h3>
                  <p className="mt-2 max-w-[38rem]">
                    <RichText text={step.body} links={links} />
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
          <a href={PHONE_HREF} className="btn btn-clay w-full sm:w-auto">
            <PhoneIcon />
            {cta.admissions}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
