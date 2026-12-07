import Lenis from "lenis";

let instance: Lenis | null = null;

export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

type ScrollOptions = {
  offset?: number;
  duration?: number;
  immediate?: boolean;
};

export function scrollToTarget(
  target: string | HTMLElement | number,
  opts: ScrollOptions = {},
) {
  if (instance) {
    instance.scrollTo(target, {
      offset: -72,
      duration: 1.1,
      ...opts,
    });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }
  const el =
    typeof target === "string" ? document.querySelector(target) : target;
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function scrollToTop() {
  if (instance) {
    instance.scrollTo(0, { duration: 1.2 });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function stopScroll() {
  instance?.stop();
}

export function startScroll() {
  instance?.start();
}
