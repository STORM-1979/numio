"use client";

import { useEffect } from "react";

/**
 * Global scroll effects engine.
 * Drives `.reveal` fade-ins and `[data-countup]` counters.
 * Uses scroll/resize listeners plus a low-frequency interval so it
 * still fires inside sandboxed renderers where rAF / IntersectionObserver
 * can be throttled. Pure getBoundingClientRect detection.
 */
export default function ScrollFx() {
  useEffect(() => {
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal")
    );
    const countEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-countup]")
    );
    const counted = new WeakSet<HTMLElement>();

    const inView = (el: HTMLElement, ratio = 0.88) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * ratio && r.bottom > 0;
    };

    const runCount = (el: HTMLElement) => {
      if (counted.has(el)) return;
      counted.add(el);
      const target = parseFloat(el.dataset.countup || "0");
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const steps = 45;
      const duration = 1600;
      let i = 0;
      const tick = () => {
        i += 1;
        const p = Math.min(i / steps, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = (target * eased).toFixed(decimals);
        el.textContent = prefix + val + suffix;
        if (p < 1) window.setTimeout(tick, duration / steps);
      };
      tick();
    };

    const check = () => {
      for (const el of revealEls) {
        if (inView(el)) el.classList.add("in");
      }
      for (const el of countEls) {
        if (inView(el)) runCount(el);
      }
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    const id = window.setInterval(check, 400);

    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      window.clearInterval(id);
    };
  }, []);

  return null;
}
