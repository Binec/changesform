import { Eyebrow } from "../components/Eyebrow";
import { InsuranceLink } from "../components/InsuranceLink";
import { NudgeArrow, PhoneIcon } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { RichText } from "../components/RichText";
import { cta, insurance } from "../content";
import { insurers } from "../data/insurers";
import { PHONE_HREF } from "../lib/links";
import { phase } from "../lib/motion";

export function Insurance() {
  return (
    <section
      aria-labelledby="insurance-title"
      className="relative isolate overflow-hidden border-t border-line bg-sand py-20 md:py-24"
    >
      {/* Two very faint washes of warm and sage light, drifting slowly. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="anim-light-drift absolute -left-[18%] -top-[55%] size-[68rem] rounded-full bg-[radial-gradient(closest-side,rgb(157_99_23/0.075),rgb(157_99_23/0.03)_55%,transparent)]" />
        <div
          className="anim-light-drift absolute -bottom-[85%] -right-[22%] size-[76rem] rounded-full bg-[radial-gradient(closest-side,rgb(88_121_112/0.07),rgb(88_121_112/0.03)_55%,transparent)]"
          style={phase(-11)}
        />
      </div>

      <div className="wrap">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <Eyebrow>{insurance.eyebrow}</Eyebrow>
            <Reveal as="h2" id="insurance-title" delay={100} className="t-h2 mt-8 text-balance">
              {insurance.title}
            </Reveal>
          </div>
          <Reveal as="p" delay={200} className="max-w-[44rem] lg:col-span-7 lg:pt-[46px]">
            {insurance.body}
          </Reveal>
        </div>

        {/* Logos in the site's monochrome; each warms back to color on hover. */}
        {/* One row on wide screens; on mid-size screens the side padding balances the wrap to four and three. */}
        <ul className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-9 border-y border-brown/40 py-10 max-[359px]:gap-x-6 max-[359px]:[--logo-scale:0.82] sm:gap-x-14 md:max-xl:px-[calc((100%-760px)/2)] lg:py-12 xl:flex-nowrap xl:justify-between xl:gap-x-8">
          {insurers.map((insurer, index) => (
            <Reveal as="li" key={insurer.alt} delay={index * 90} className="flex h-[52px] items-center">
              <img
                src={insurer.src}
                alt={insurer.alt}
                loading="lazy"
                decoding="async"
                style={{ height: `calc(${insurer.height}px * var(--logo-scale, 1))` }}
                className="ins-logo ins-logo-live"
              />
            </Reveal>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-14">
          <Reveal as="p" className="max-w-[36rem]">
            <RichText text={insurance.note} links={[{ match: "call us", href: PHONE_HREF }]} />
          </Reveal>
          <Reveal delay={150} className="flex flex-col items-start gap-x-9 gap-y-6 sm:flex-row sm:items-center">
            <a href={PHONE_HREF} className="btn btn-clay w-full sm:w-auto">
              <PhoneIcon />
              {cta.call}
            </a>
            <InsuranceLink className="link-line">
              {cta.form}
              <NudgeArrow />
            </InsuranceLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
