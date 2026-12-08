import zenImage from "../assets/zen-garden.webp";
import { Eyebrow } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { dual } from "../content";
import { phase } from "../lib/motion";

/** The site's gray band with a photograph beside a cream panel. */
export function DualDiagnosis() {
  return (
    <section aria-labelledby="dual-title" className="bg-mist py-20 md:py-24">
      <div className="wrap grid lg:grid-cols-12">
        <Reveal bare className="img-reveal relative aspect-[5/4] lg:col-span-7 lg:aspect-auto lg:min-h-[620px]">
          <div className="img-clip absolute inset-0">
            <img
              src={zenImage}
              alt="An indoor garden with a stone Buddha and green plants at Changes Wellness Center"
              width={920}
              height={1037}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-[50%_58%]"
            />
          </div>
        </Reveal>

        <div className="bg-cream px-6 py-12 sm:px-12 lg:col-span-5 lg:flex lg:flex-col lg:justify-center lg:py-20">
          <Eyebrow>{dual.eyebrow}</Eyebrow>
          <Reveal as="h2" id="dual-title" delay={100} className="t-h2-sm mt-8 text-balance">
            {dual.title}
          </Reveal>
          <Reveal as="p" delay={200} className="mt-8">
            {dual.lead}
          </Reveal>

          {/* Each substance rests in its own pill, bobbing very slightly out of step. */}
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {dual.substances.map((substance, index) => (
              <Reveal as="li" key={substance} delay={250 + index * 110}>
                <span className="pill anim-float border-brown/50 px-4 py-2 text-[14px]" style={phase(index * -1.7)}>
                  {substance}
                </span>
              </Reveal>
            ))}
          </ul>

          <Reveal as="p" delay={300} className="mt-8">
            {dual.body}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
