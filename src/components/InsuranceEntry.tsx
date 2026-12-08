import { ArrowRight, ChevronUp, LockKeyhole, ShieldCheck, X } from "lucide-react";
import {
  useEffect, useImperativeHandle, useLayoutEffect, useRef, useState, useSyncExternalStore,
  type FormEvent, type KeyboardEvent, type Ref,
} from "react";
import { createPortal } from "react-dom";
import { cta, insurance } from "../content";
import { getInsuranceFormToken, INSURANCE_ACTION, INSURANCE_POST_URL } from "../lib/insuranceSubmission";
import { INSURANCE_URL, PHONE_HREF } from "../lib/links";

export type InsuranceEntryHandle = { open: () => void };

const desktopQuery = "(min-width: 1024px)";
const getDesktop = () => window.matchMedia(desktopQuery).matches;
function watchDesktop(notify: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

function containKeyboardFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
    'button:not(:disabled), input:not([type="hidden"]), textarea, a[href]',
  )).filter((item) => item.tabIndex >= 0 && item.getClientRects().length > 0);
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first?.focus();
  }
}

export function InsuranceEntry({ ref }: { ref: Ref<InsuranceEntryHandle> }) {
  const desktop = useSyncExternalStore(watchDesktop, getDesktop, () => false);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({ name: "", email: "", subject: "Insurance verification", message: "" });
  const [status, setStatus] = useState<"idle" | "preparing" | "error">("idle");
  const nameRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const request = useRef<AbortController | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pressedBackdrop = useRef(false);

  function openForm() {
    if (desktop) {
      panelRef.current?.scrollIntoView({
        block: "center",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
      nameRef.current?.focus({ preventScroll: true });
    } else {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
    }
  }
  useImperativeHandle(ref, () => ({ open: openForm }));

  function closeSheet() {
    request.current?.abort();
    setOpen(false);
  }

  useLayoutEffect(() => {
    if (desktop) {
      setOpen(false);
      return;
    }
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    dialog.showModal();

    return () => {
      dialog.close();
      root.style.overflow = previousOverflow;
      document.body.style.overflow = previousBodyOverflow;
      if (opener.current?.isConnected) opener.current.focus({ preventScroll: true });
    };
  }, [open, desktop]);

  useEffect(() => () => request.current?.abort(), [desktop]);

  function updateField(field: keyof typeof draft, value: string) {
    setDraft((current) => ({ ...current, [field]: value }));
    if (status === "error") setStatus("idle");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (request.current) return;

    for (const input of form.querySelectorAll<HTMLInputElement>("input[required]")) {
      input.setCustomValidity(input.value.trim() ? "" : "Please complete this field.");
    }
    if (!form.reportValidity()) return;

    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort("timeout"), 12000);
    setStatus("preparing");
    try {
      const token = await getInsuranceFormToken(controller.signal);
      if (controller.signal.aborted || !form.isConnected) return;
      (form.elements.namedItem("msg_nonce") as HTMLInputElement).value = token;
      // The center's server receives the native POST and provides the actual confirmation.
      HTMLFormElement.prototype.submit.call(form);
      setStatus("idle");
    } catch {
      setStatus(controller.signal.aborted && controller.signal.reason !== "timeout" ? "idle" : "error");
    } finally {
      window.clearTimeout(timeout);
      request.current = null;
    }
  }

  const form = (
    <div ref={panelRef} id="insurance-verification" className="verification-content">
      <div className="verification-eyebrow"><span aria-hidden="true" />{insurance.eyebrow}</div>
      <h2 id="verification-title" className="verification-title">{cta.verify}</h2>
      <form
        className="verification-form"
        method="post"
        action={INSURANCE_POST_URL}
        aria-labelledby="verification-title"
        aria-busy={status === "preparing"}
        onSubmit={submit}
      >
        <input type="hidden" name="action" value={INSURANCE_ACTION} />
        <input type="hidden" name="msg_nonce" defaultValue="" />
        <input type="hidden" name="msg_redirect" value={INSURANCE_URL} />
        <input type="hidden" name="_wp_http_referer" value="/verify-insurance/" />
        <input type="text" name="msg_website" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div className="verification-field">
          <label htmlFor="verification-name">Your name</label>
          <input
            ref={nameRef} id="verification-name" name="msg_name" type="text" autoComplete="name"
            placeholder="Full name" maxLength={150} required value={draft.name} readOnly={status === "preparing"}
            onChange={(e) => { e.target.setCustomValidity(""); updateField("name", e.target.value); }}
          />
        </div>
        <div className="verification-field">
          <label htmlFor="verification-email">Your email</label>
          <input
            id="verification-email" name="msg_email" type="email" autoComplete="email" inputMode="email"
            placeholder="you@example.com" maxLength={254} required value={draft.email} readOnly={status === "preparing"}
            onChange={(e) => { e.target.setCustomValidity(""); updateField("email", e.target.value); }}
          />
        </div>
        <div className="verification-field">
          <label htmlFor="verification-subject">Subject</label>
          <input
            id="verification-subject" name="msg_subject" type="text" autoComplete="off"
            maxLength={200} required value={draft.subject} readOnly={status === "preparing"}
            onChange={(e) => { e.target.setCustomValidity(""); updateField("subject", e.target.value); }}
          />
        </div>
        <div className="verification-field">
          <label htmlFor="verification-message">Your message <span>(optional)</span></label>
          <textarea
            id="verification-message" name="msg_message" rows={2} maxLength={3000} autoComplete="off"
            value={draft.message} readOnly={status === "preparing"} onChange={(e) => updateField("message", e.target.value)}
          />
        </div>
        {status === "error" && (
          <p className="verification-error" role="alert">
            Your details have not been sent. <a href={INSURANCE_URL}>Open the insurance form</a> or <a href={PHONE_HREF}>call admissions</a>.
          </p>
        )}
        <button className="verification-submit" type="submit" disabled={status === "preparing"}>
          {status === "preparing" ? "Connecting..." : cta.form}
          <ArrowRight size={17} strokeWidth={1.4} aria-hidden="true" />
        </button>
      </form>
      <p className="verification-note"><LockKeyhole aria-hidden="true" size={13} strokeWidth={1.5} />24/7 Confidential Admissions.</p>
    </div>
  );

  if (desktop) return <aside className="hero-verification" aria-labelledby="verification-title">{form}</aside>;

  return createPortal(
    <>
      <button
        type="button" className="verification-tab" aria-haspopup="dialog" aria-controls="verification-sheet"
        aria-expanded={open} onClick={openForm}
      >
        <ShieldCheck size={20} strokeWidth={1.35} aria-hidden="true" />
        <span>Verify your insurance</span>
        <ChevronUp size={18} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef} id="verification-sheet" className="verification-sheet" aria-labelledby="verification-title"
        aria-modal="true" onCancel={(e) => { e.preventDefault(); closeSheet(); }} onKeyDown={containKeyboardFocus}
        onPointerDown={(e) => { pressedBackdrop.current = e.target === e.currentTarget; }}
        onClick={(e) => { if (pressedBackdrop.current && e.target === e.currentTarget) closeSheet(); }}
      >
        <div className="verification-sheet-content">
          <div className="verification-sheet-chrome">
            <div aria-hidden="true" className="verification-grip" />
            <button type="button" className="verification-close" aria-label="Close insurance form" onClick={closeSheet}>
              <X aria-hidden="true" size={22} strokeWidth={1.4} />
            </button>
          </div>
          {form}
        </div>
      </dialog>
    </>,
    document.body,
  );
}