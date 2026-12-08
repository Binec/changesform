import approachImage from "../assets/approach-table.webp";
import { Eyebrow } from "../components/Eyebrow";
import { PhoneIcon } from "../components/icons";
import { Reveal } from "../components/Reveal";
import { approach, cta } from "../content";
import { PHONE_HREF } from "../lib/links";

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="bg-cream py-20 md:py-24">
      <div className="wrap">
        <div className="grid items-center gap-y-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="lg:col-span-5">
            <Eyebrow>{approach.eyebrow}</Eyebrow>
            <Reveal as="h2" id="approach-title" delay={100} className="t-h2 mt-8 text-balance">
              {approach.title}
            </Reveal>
            <Reveal as="p" delay={200} className="mt-8 max-w-[34rem]">
              {approach.body}
            </Reveal>
          </div>

          <Reveal bare className="img-reveal lg:col-span-7">
            <div className="img-clip aspect-[4/3]">
              <img
                src={approachImage}
                alt="A round table with soft chairs beside the dining area at Changes Wellness Center"
                width={1024}
                height={683}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* The site's hairline grid: serif title, short supporting line. */}
        <ul className="mt-16 grid border-t border-brown/40 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {approach.features.map((feature, index) => (
            <li
              key={feature.title}
              className="group relative border-b border-brown/40 bg-sand sm:border-r sm:even:border-r-0 lg:even:border-r lg:last:border-r-0"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#f5e9d9] opacity-0 transition-opacity duration-[900ms] ease-calm group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-amber transition-transform duration-[1100ms] ease-calm group-hover:scale-x-100"
              />
              <Reveal delay={index * 130} className="relative flex min-h-[174px] flex-col gap-3 p-6">
                <h3 className="t-h3">{feature.title}</h3>
                <p>{feature.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 flex justify-center md:mt-14">
          <a href={PHONE_HREF} className="btn btn-clay w-full sm:w-auto">
            <PhoneIcon />
            {cta.plan}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
