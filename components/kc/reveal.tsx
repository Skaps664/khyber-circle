"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Fades sections in as they scroll into view. Cards inside [data-stagger] follow one after another. */
export function Reveal() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = new Set<HTMLElement>();
    document.querySelectorAll<HTMLElement>("main section:not(#top) > *, main footer .grid > div").forEach((el) => {
      targets.add(el);
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.setProperty("--kc-d", `${Math.min(siblings.indexOf(el), 3) * 90}ms`);
    });
    document.querySelectorAll<HTMLElement>("[data-stagger] > *").forEach((el) => {
      targets.add(el);
      const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
      el.style.setProperty("--kc-d", `${Math.min(siblings.indexOf(el), 6) * 80}ms`);
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach((el) => {
      const r = el.getBoundingClientRect();
      // Leave anything already on screen alone, so nothing flickers on load.
      if (r.top < window.innerHeight && r.bottom > 0) return;
      el.classList.add("kc-reveal");
      io.observe(el);
    });

    return () => io.disconnect();
  }, [path]);

  return null;
}
