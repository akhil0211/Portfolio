import type Lenis from "lenis";

/** Tiny module-level handle so any component can scroll or pause smooth scrolling. */
let instance: Lenis | null = null;
export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

export function scrollToHash(hash: string, offset = -88) {
  const el = hash === "#home" || hash === "#" ? null : document.querySelector(hash);
  const lenis = instance;
  if (lenis) {
    if (el) lenis.scrollTo(el as HTMLElement, { offset, duration: 1.4 });
    else lenis.scrollTo(0, { duration: 1.4 });
  } else if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}
