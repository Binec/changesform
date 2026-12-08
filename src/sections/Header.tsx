import logoBrown from "../assets/logo-brown.webp";
import logoWhite from "../assets/logo-white.webp";
import { PhoneIcon } from "../components/icons";
import { InsuranceLink } from "../components/InsuranceLink";
import { cta } from "../content";
import { useScrolled } from "../hooks/useScrolled";
import { PHONE_HREF } from "../lib/links";
import { cn } from "../utils/cn";

/**
 * Mirrors the live site's header: action on the left, centered logo, underlined
 * link on the right. Transparent over the hero, then settles onto cream.
 */
export function Header() {
  const scrolled = useScrolled(48);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-700 ease-calm",
        scrolled ? "bg-cream/90 text-brown shadow-[0_1px_0_rgb(121_95_88/0.2)] backdrop-blur-md" : "text-white",
      )}
    >
      <div
        className={cn(
          "wrap admission-header flex items-center justify-between gap-4 transition-[height] duration-700 ease-calm lg:grid lg:grid-cols-[1fr_auto_1fr]",
          scrolled ? "h-[64px] lg:h-[68px]" : "h-[72px] lg:h-[80px]",
        )}
      >
        <a
          href={PHONE_HREF}
          className="header-call t-eyebrow inline-flex items-center gap-3 justify-self-start whitespace-nowrap py-[15px]"
        >
          <PhoneIcon />
          {cta.call}
        </a>

        <a
          href="#top"
          aria-label="Changes Wellness Center"
          className="relative order-first block h-[32px] w-[113px] shrink-0 max-[359px]:h-[27px] max-[359px]:w-[96px] lg:order-none lg:h-[43px] lg:w-[152px]"
        >
          <img
            src={logoWhite}
            alt=""
            width={617}
            height={175}
            className={cn(
              "absolute inset-0 size-full object-contain transition-opacity duration-700 ease-calm",
              scrolled && "opacity-0",
            )}
          />
          <img
            src={logoBrown}
            alt=""
            width={617}
            height={175}
            className={cn(
              "absolute inset-0 size-full object-contain transition-opacity duration-700 ease-calm",
              !scrolled && "opacity-0",
            )}
          />
        </a>

        <InsuranceLink
          className="t-eyebrow relative hidden justify-self-end border-b border-amber pb-1.5 text-brown-deep before:absolute before:-inset-x-2 before:-inset-y-3 lg:inline-block"
        >
          {cta.verify}
        </InsuranceLink>
      </div>
    </header>
  );
}
