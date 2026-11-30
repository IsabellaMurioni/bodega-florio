import { useEffect, useRef, type MouseEvent, type PointerEvent } from 'react';

/** Grace delay before a hover-opened menu closes, so a cursor slipping off doesn't flicker it. */
const CLOSE_DELAY = 150;

/**
 * Hover behavior for a dropdown wrapper: with a mouse it opens on enter and closes on leave
 * (after a short delay). Touch and keyboard keep the click toggle. Spread `wrapperProps` on the
 * element that holds both the trigger and the panel, and call `onTriggerClick` from the trigger.
 */
export function useHoverMenu(open: boolean, setOpen: (open: boolean) => void) {
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const wrapperProps = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      window.clearTimeout(timer.current);
      setOpen(true);
    },
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setOpen(false), CLOSE_DELAY);
    },
  };

  /** Mouse clicks on an already hover-opened menu keep it open; keyboard and touch toggle. */
  const onTriggerClick = (event: MouseEvent) => {
    const mouse = (event.nativeEvent as globalThis.PointerEvent).pointerType === 'mouse';
    if (open && mouse && event.detail > 0) return;
    setOpen(!open);
  };

  return { wrapperProps, onTriggerClick };
}
