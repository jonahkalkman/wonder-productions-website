/** Milliseconds between items that come into view together. */
const STAGGER = 90;
/** A heading gets a head start on the content below it. */
const AFTER_HEADING = 220;
/** Longest wait, so fast scrolling never leaves gaps on the screen. */
const MAX_WAIT = 900;
/** Extra wait while the page transition still covers the top of the page. */
export const WIPE_WAIT = 350;

type Item = { show: () => void; heading: boolean };

const items = new Map<Element, Item>();
let observer: IntersectionObserver | undefined;
let nextSlot = 0;

const inPageOrder = (a: Element, b: Element) =>
  a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;

function onIntersect(entries: IntersectionObserverEntry[]) {
  const now = performance.now();
  const start = "wipe" in document.documentElement.dataset ? now + WIPE_WAIT : now;
  let slot = Math.max(start, nextSlot);

  const visible = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
  for (const element of visible.sort(inPageOrder)) {
    const item = items.get(element);
    if (!item) continue;
    stop(element);
    window.setTimeout(item.show, slot - now);
    slot = Math.min(slot + (item.heading ? AFTER_HEADING : STAGGER), start + MAX_WAIT);
  }
  nextSlot = slot;
}

function stop(element: Element) {
  items.delete(element);
  observer?.unobserve(element);
}

/** Calls `show` once the element scrolls into view, one after another in page order. */
export function queueReveal(element: Element, item: Item) {
  // The margin stays below the footer's bottom bar, which must still get into view.
  observer ??= new IntersectionObserver(onIntersect, { rootMargin: "0px 0px -24px 0px" });
  items.set(element, item);
  observer.observe(element);
  return () => stop(element);
}
