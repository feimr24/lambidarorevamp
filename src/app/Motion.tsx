"use client";
import { useEffect } from "react";

/**
 * Reveals [data-reveal] elements once, and lets the hero documents follow the pointer and
 * the scroll position. The documents ease towards their target, so wheel steps stay smooth.
 */
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
      if (element.getBoundingClientRect().top < innerHeight * 0.9) continue;
      element.dataset.reveal = "waiting";
      observer.observe(element);
    }

    const docs = document.querySelector<HTMLElement>(".hero-docs");
    const target = { x: 0, y: 0, scroll: 0 };
    const current = { ...target };
    let frame = 0;
    const step = () => {
      frame = 0;
      let moving = false;
      for (const key of ["x", "y", "scroll"] as const) {
        const gap = target[key] - current[key];
        moving ||= Math.abs(gap) > 0.001;
        current[key] += gap * 0.07;
        docs?.style.setProperty("--" + key, current[key].toFixed(4));
      }
      if (moving) frame = requestAnimationFrame(step);
    };
    const request = () => {
      frame ||= requestAnimationFrame(step);
    };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || scrollY > innerHeight) return;
      target.x = event.clientX / innerWidth - 0.5;
      target.y = event.clientY / innerHeight - 0.5;
      request();
    };
    const onScroll = () => {
      target.scroll = Math.min(1, scrollY / innerHeight);
      request();
    };
    addEventListener("pointermove", onPointer, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onPointer);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}
