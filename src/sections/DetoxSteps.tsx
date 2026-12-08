import stepsImage from "../assets/steps-living.webp";
import { Eyebrow, Hairline } from "../components/Eyebrow";
import { PhoneIcon } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { cta, detox } from "../content";
import { useParallax } from "../hooks/useParallax";
import { PHONE_HREF } from "../lib/links";

/**
 * Follows the site's "pathway" pattern: the living room under a brown wash,
 * heading on the left, a hairline-ruled list of steps on the right.
 */
export function DetoxSteps() {
  const backdrop = useParallax<HTMLDivElement>({ speed: 0.1, max: 90 });

  return (
    <section aria-labelledby="steps-title" className="relative isolate bg-brown-deep py-20 text-white md:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={backdrop} className="absolute inset-x-0 -inset-y-[14%]">
          <img
            src={stepsImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="anim-breathe-zoom size-full object-cover"
          />
        </div>
        <div className="steps-veil absolute inset-0" />
      </div>

      <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
        {/* Stays alongside the steps while they are read. */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start xl:col-span-4">
          <Eyebrow tone="light">{detox.eyebrow}</Eyebrow>
          <Reveal as="h2" id="steps-title" delay={100} className="t-h2 mt-8 text-balance">
            {detox.title}
          </Reveal>
          <Reveal as="p" delay={200} className="mt-8 max-w-[30rem]">
            {detox.body}
          </Reveal>
        </div>

        <div className="lg:col-span-7 xl:col-span-8">
          <ol>
            {detox.steps.map((item, index) => (
              <Reveal as="li" bare key={item.step} delay={index * 90}>
                <span aria-hidden="true" className="rule text-white/50" />
                <div className="reveal-in grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 py-6 sm:grid-cols-[112px_1fr] sm:items-start sm:gap-x-8 sm:gap-y-0">
                  <p className="font-display text-[22px] lining-nums leading-8 tracking-[0.04em] sm:row-span-3">
                    {item.step}
                  </p>
                  <p className="leading-none sm:pt-1">
                    <span className="pill">{item.when}</span>
                  </p>
                  <h3 className="t-h3 col-span-2 sm:col-span-1 sm:col-start-2 sm:mt-3">{item.title}</h3>
                  <p className="col-span-2 sm:col-span-1 sm:col-start-2 sm:mt-2">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Hairline tone="light" />

          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-12 lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <Reveal as="p" className="max-w-[32rem] font-display text-[22px] italic leading-[1.4] tracking-[0.01em]">
              {detox.note}
            </Reveal>
            <Reveal delay={150} className="shrink-0">
              <a href={PHONE_HREF} className="btn btn-clay w-full sm:w-auto">
                <PhoneIcon />
                {cta.admissions}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
