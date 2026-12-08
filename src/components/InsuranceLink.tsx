import { createContext, useContext, type ComponentPropsWithoutRef } from "react";
import { INSURANCE_URL } from "../lib/links";

export const InsuranceAccess = createContext<(() => void) | null>(null);

export function InsuranceLink({ children, onClick, ...props }: ComponentPropsWithoutRef<"a">) {
  const openForm = useContext(InsuranceAccess);
  return (
    <a
      {...props}
      href={INSURANCE_URL}
      aria-controls="insurance-verification"
      onClick={(event) => {
        onClick?.(event);
        if (!openForm || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openForm();
      }}
    >
      {children}
    </a>
  );
}