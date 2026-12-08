import { Fragment, useEffect, useState, type ReactNode } from "react";
import heroImage from "../assets/hero-bedroom.webp";
import { NudgeArrow, PhoneIcon } from "../components/icons";
import { InsuranceLink } from "../components/InsuranceLink";
import { cta, hero } from "../content";
import { useParallax } from "../hooks/useParallax";
import { PHONE_HREF } from "../lib/links";
import { delay } from "../lib/motion";
import { cn } from "../utils/cn";

export function Hero({ children }: { children: ReactNode }) {
  const backdrop = useParallax<HTMLDivElement>({ speed: 0.16, max: 110 });
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Break the headline after its comma so each thought rises on its own line.
  const breakAt = hero.title.indexOf(",") + 1;
  const lines = [hero.title.slice(0, breakAt), hero.title.slice(breakAt).trim()];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="admissions-hero relative isolate overflow-hidden bg-brown-ink text-white"
    >
      {/* A private room at the residence, breathing slowly under warm daylight. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div ref={backdrop} className="absolute inset-x-0 -inset-y-[9%]">
          <img
            src={heroImage}
            alt=""
            width={1920}
            height={1088}
            fetchPriority="high"
            decoding="async"
            className="anim-breathe-zoom size-full origin-[62%_55%] object-cover object-[60%_50%]"
          />
        </div>
        <div className="hero-veil absolute inset-0" />
        <div className="absolute inset-0 bg-brown/25 mix-blend-multiply" />
        <div className="anim-light-drift absolute -right-[12%] top-[4%] h-[78%] w-[58%] rounded-full bg-[radial-gradient(closest-side,rgb(255_232_198/0.2),transparent)]" />
      </div>

      <div className={cn("admissions-layout", entered && "is-in")}>
        <div className="admissions-intro">
          <p className="admissions-eyebrow t-eyebrow reveal-in" style={delay(100)}>
            {hero.eyebrow}
          </p>

          <h1 id="hero-title" className="admissions-title">
            {lines.map((line, index) => (
              <Fragment key={line}>
                {index > 0 && " "}
                <span className="line-mask">
                  <span style={delay(300 + index * 180)}>{line}</span>
                </span>
              </Fragment>
            ))}
          </h1>

          <p className="admissions-description reveal-in" style={delay(500)}>
            {hero.body}
          </p>

          <div className="admissions-actions reveal-in" style={delay(650)}>
            <a href={PHONE_HREF} className="btn btn-clay w-full sm:w-auto">
              <PhoneIcon />
              {cta.call}
            </a>
            <InsuranceLink className="link-line hidden lg:inline-flex">
              {cta.verify}
              <NudgeArrow />
            </InsuranceLink>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
