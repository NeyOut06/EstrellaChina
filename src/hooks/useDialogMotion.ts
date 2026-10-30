import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

type DialogPhase = "closed" | "entering" | "open" | "closing";
type DialogVariant = "drawer" | "modal";

let scrollLocks = 0;
let originalOverflow = "";

function lockScroll() {
  if (scrollLocks++ === 0) {
    originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--scrollLocks === 0) document.body.style.overflow = originalOverflow;
  };
}

/** Keeps native focus containment and the backdrop alive until the exit completes. */
export function useDialogMotion(
  dialogRef: RefObject<HTMLDialogElement | null>,
  open: boolean,
  onClose: () => void,
  { variant = "modal" }: { variant?: DialogVariant } = {},
) {
  const [phase, setPhase] = useState<DialogPhase>("closed");
  const phaseRef = useRef<DialogPhase>("closed");
  const closeRef = useRef(onClose);
  const animationRef = useRef<Animation | null>(null);
  const generation = useRef(0);
  const releaseScroll = useRef<(() => void) | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  closeRef.current = onClose;

  const animateTo = useCallback(
    async (show: boolean, notify = false) => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      if (!show && !dialog.open) {
        if (notify) closeRef.current();
        return;
      }
      const token = ++generation.current;
      const wasOpen = dialog.open;
      const current = wasOpen ? getComputedStyle(dialog) : null;
      const currentTransform = current?.transform ?? "none";
      const currentOpacity = current?.opacity ?? "1";
      animationRef.current?.cancel();
      if (timerRef.current) clearTimeout(timerRef.current);

      if (show && !wasOpen) {
        dialog.showModal();
        releaseScroll.current ??= lockScroll();
      }
      const nextPhase = show ? "entering" : "closing";
      phaseRef.current = nextPhase;
      dialog.dataset.phase = nextPhase;
      dialog.dataset.dialogMotion = variant;
      setPhase(nextPhase);

      const reduceMotion = matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const closedTransform =
        variant === "drawer"
          ? "translateX(100%)"
          : "translateY(12px) scale(0.97)";
      const duration = reduceMotion ? 120 : show ? 240 : 180;
      const from = {
        opacity: show && !wasOpen ? "0" : currentOpacity,
        transform: reduceMotion
          ? "none"
          : show && !wasOpen
            ? closedTransform
            : currentTransform,
      };
      const to = {
        opacity: show ? "1" : "0",
        transform: reduceMotion || show ? "none" : closedTransform,
      };
      const animation = dialog.animate([from, to], {
        duration,
        easing:
          variant === "drawer"
            ? "cubic-bezier(0.32, 0.72, 0, 1)"
            : "cubic-bezier(0.23, 1, 0.32, 1)",
        fill: "forwards",
      });
      animationRef.current = animation;
      await Promise.race([
        animation.finished.catch(() => undefined),
        new Promise<void>((resolve) => {
          timerRef.current = setTimeout(resolve, duration + 80);
        }),
      ]);
      if (token !== generation.current) return;
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = null;
      if (show) {
        phaseRef.current = "open";
        dialog.dataset.phase = "open";
        setPhase("open");
        animation.cancel();
      } else {
        dialog.close();
        animation.cancel();
        releaseScroll.current?.();
        releaseScroll.current = null;
        phaseRef.current = "closed";
        dialog.dataset.phase = "closed";
        setPhase("closed");
        if (notify) closeRef.current();
      }
      animationRef.current = null;
    },
    [dialogRef, variant],
  );

  useLayoutEffect(() => {
    void animateTo(open);
  }, [open, animateTo]);

  useEffect(
    () => () => {
      generation.current++;
      if (timerRef.current) clearTimeout(timerRef.current);
      animationRef.current?.cancel();
      dialogRef.current?.close();
      releaseScroll.current?.();
      releaseScroll.current = null;
    },
    [dialogRef],
  );

  const requestClose = useCallback(() => {
    if (phaseRef.current !== "closing") void animateTo(false, true);
  }, [animateTo]);

  return { requestClose, phase };
}
