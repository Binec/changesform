import { useState } from "react";
import { Eyebrow } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";
import { RichText, type InlineLink } from "../components/RichText";
import { faq } from "../content";
import { PHONE_HREF, PHONE_NUMBER } from "../lib/links";
import { cn } from "../utils/cn";

/** The phone number in an answer becomes tappable; the wording is unchanged. */
const links: InlineLink[] = [{ match: PHONE_NUMBER, href: PHONE_HREF }];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-title" className="bg-cream py-20 md:py-24">
      <div className="wrap grid gap-y-12 lg:grid-cols-12 lg:gap-x-14">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <Reveal as="h2" id="faq-title" delay={100} className="t-h2-sm mt-8 text-balance">
            {faq.title}
          </Reveal>
        </div>

        <ul className="border-b border-brown/40 lg:col-span-8">
          {faq.items.map((item, index) => {
            const open = openIndex === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <Reveal as="li" key={item.q} delay={Math.min(index, 5) * 70} className="border-t border-brown/40">
                <h3>
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={open}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="group grid w-full cursor-pointer grid-cols-[2rem_1fr_auto] items-baseline gap-x-2 py-6 text-left sm:grid-cols-[3rem_1fr_auto]"
                  >
                    <span className="font-display text-[20px] lining-nums leading-none text-amber">{index + 1}.</span>
                    <span className="font-display text-[22px] leading-[1.25] tracking-[0.01em] transition-colors duration-500 ease-calm group-hover:text-brown-deep sm:text-[26px]">
                      {item.q}
                    </span>
                    {/* Plus that folds into a minus. */}
                    <span aria-hidden="true" className="relative ml-4 block size-[15px] self-center">
                      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                      <span
                        className={cn(
                          "absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-700 ease-calm",
                          open && "rotate-90",
                        )}
                      />
                    </span>
                  </button>
                </h3>

                <div id={answerId} role="region" aria-labelledby={questionId} data-open={open} className="acc-panel">
                  <div>
                    <p className="max-w-[46rem] pb-7 pl-[2.5rem] pr-8 sm:pl-[3.5rem]">
                      <RichText text={item.a} links={links} />
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
