import { INSURANCE_URL } from "./links";

const origin = new URL(INSURANCE_URL).origin;
const publishedPage = `${origin}/wp-json/wp/v2/pages/3730?_fields=content`;
export const INSURANCE_POST_URL = `${origin}/wp-admin/admin-post.php`;
export const INSURANCE_ACTION = "msg_form_submit";

// Obtain the public form's current token at submission time, never from a saved copy.
export async function getInsuranceFormToken(signal: AbortSignal): Promise<string> {
  const response = await fetch(publishedPage, {
    signal,
    cache: "no-store",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error("Insurance form unavailable");

  const page = await response.json();
  if (typeof page?.content?.rendered !== "string") throw new Error("Insurance form unavailable");

  // Read only known fields from inert markup; remote HTML is never added to the page.
  const template = document.createElement("template");
  template.innerHTML = page.content.rendered;
  const form = Array.from(template.content.querySelectorAll("form")).find((candidate) =>
    candidate.method.toLowerCase() === "post" &&
    candidate.getAttribute("action") === INSURANCE_POST_URL &&
    candidate.querySelector<HTMLInputElement>('[name="action"]')?.value === INSURANCE_ACTION,
  );
  const token = form?.querySelector<HTMLInputElement>('input[name="msg_nonce"]')?.value;
  if (!token || !/^[a-z\d]{10}$/i.test(token)) throw new Error("Insurance form unavailable");
  return token;
}