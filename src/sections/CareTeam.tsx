import eric from "../assets/team-eric.webp";
import lisa from "../assets/team-lisa.webp";
import maryna from "../assets/team-maryna.webp";
import { Eyebrow, Hairline } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { team } from "../content";

/** Portraits from changeswellness.com, in the order the team appears in the copy. */
const portraits = [lisa, eric, maryna];

/** Rounded portrait cards with the name set over the photo, as on the site. */
export function CareTeam() {
  return (
    <section aria-labelledby="team-title" className="bg-cream py-20 md:py-24">
      <div className="wrap">
        <Eyebrow>{team.eyebrow}</Eyebrow>
        <Hairline className="mt-6" />

        <div className="mt-10 grid gap-y-8 lg:grid-cols-12 lg:gap-x-14">
          <Reveal as="h2" id="team-title" className="t-h2 text-balance lg:col-span-5">
            {team.title}
          </Reveal>
          <Reveal as="p" delay={150} className="max-w-[44rem] lg:col-span-7 lg:pt-3">
            {team.body}
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {team.members.map((member, index) => (
            <Reveal as="li" key={member.name} delay={index * 160} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-brown/10">
                <img
                  src={portraits[index]}
                  alt=""
                  width={640}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover object-top transition-transform duration-[2400ms] ease-calm group-hover:scale-[1.045]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#241915]/90 via-[#241915]/35 to-transparent"
                />
                <h3 className="absolute inset-x-6 bottom-6 font-accent text-[26px] leading-[1.15] tracking-[0.03em] text-white lg:text-[28px]">
                  {member.name}
                </h3>
              </div>
              <p className="mt-5 max-w-[30rem]">{member.bio}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
