"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useDeck } from "./Deck";

// Shared dialog behaviour: Esc closes, Tab stays inside, focus returns to where it was, the page behind
// stops scrolling, and the deck stops reacting to scroll and keys while it is open.
export function useDialog(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement | null>) {
  const { setOverlay } = useDeck();
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    setOverlay(true);
    const before = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const overflow = html.style.overflow;
    html.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close.current();
        return;
      }
      if (e.key !== "Tab" || !ref.current) return;
      const items = [
        ...ref.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"),
      ];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      setOverlay(false);
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      html.style.overflow = overflow;
      before?.focus?.();
    };
  }, [open, ref, setOverlay]);
}

const noop = () => () => {};
const PHONE = "(max-width: 639px)";
function subscribePhone(onChange: () => void) {
  const m = window.matchMedia(PHONE);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
}

// A panel that slides in from the right (from the bottom on phones). Used for every "open to see more".
export default function Sheet({
  open,
  onClose,
  label,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const phone = useSyncExternalStore(subscribePhone, () => window.matchMedia(PHONE).matches, () => false);
  const off = phone ? { x: 0, y: "100%" } : { x: "100%", y: 0 };
  // Portals need document.body, which only exists in the browser.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  useDialog(open, onClose, panel);
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div key="sheet" className="fixed inset-0 z-50 flex items-end justify-end sm:items-stretch">
          <motion.div
            className="absolute inset-0 bg-[#141a12]/55 backdrop-blur-[2px]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className="relative flex max-h-[92svh] w-full flex-col border-edge bg-bg text-ink max-sm:rounded-t-2xl max-sm:border-t-2 sm:h-full sm:max-h-none sm:max-w-3xl sm:border-l-2 sm:shadow-[-6px_0_0_0_var(--shadow)]"
            initial={off}
            animate={{ x: 0, y: 0 }}
            exit={off}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
          >
            <div className="flex items-center justify-between gap-4 border-b-2 border-line px-5 py-4 sm:px-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</p>
              <button
                type="button"
                data-autofocus
                data-cursor="Close"
                onClick={onClose}
                className="btn-secondary inline-flex items-center gap-2 rounded-md px-3 py-1.5 font-mono text-xs font-bold"
              >
                <span aria-hidden="true">✕</span> Close <span className="text-muted max-sm:hidden">Esc</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-8 sm:px-10">{children}</div>
            {footer ? <div className="border-t-2 border-line px-5 py-4 sm:px-8">{footer}</div> : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
