import type { ReactNode } from "react";
import { INSURANCE_URL } from "../lib/links";
import { InsuranceLink } from "./InsuranceLink";

export type InlineLink = {
  /** Exact phrase inside the text to turn into a link. */
  match: string;
  href: string;
};

type RichTextProps = {
  text: string;
  links: InlineLink[];
  className?: string;
};

/**
 * Renders copy exactly as written, turning chosen phrases into links.
 * The wording is never touched: phrases are only wrapped where they
 * already appear, so the text stays identical to the copy deck.
 */
export function RichText({ text, links, className = "link-inline" }: RichTextProps) {
  const parts: ReactNode[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    let nextAt = -1;
    let nextLink: InlineLink | undefined;

    for (const link of links) {
      const at = text.indexOf(link.match, cursor);
      if (at !== -1 && (nextAt === -1 || at < nextAt)) {
        nextAt = at;
        nextLink = link;
      }
    }

    if (!nextLink) break;

    if (nextAt > cursor) parts.push(text.slice(cursor, nextAt));
    const Link = nextLink.href === INSURANCE_URL ? InsuranceLink : "a";
    parts.push(
      <Link key={`${nextLink.match}-${nextAt}`} href={nextLink.href} className={className}>
        {nextLink.match}
      </Link>,
    );
    cursor = nextAt + nextLink.match.length;
  }

  if (cursor < text.length) parts.push(text.slice(cursor));

  return <>{parts}</>;
}
