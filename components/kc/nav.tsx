"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { label: "What we do", href: "/#what-we-do" },
  { label: "Who it is for", href: "/#who" },
  { label: "Problem Board", href: "/problem-board" },
  { label: "Gatherings", href: "/gatherings" },
  { label: "Chapters", href: "/chapters" },
  { label: "Partners", href: "/partners" },
  { label: "Roadmap", href: "/roadmap" },
  { label: "FAQ", href: "/faq" },
];

const menuLinks = [...links.slice(0, 3), { label: "Sprints", href: "/sprints" }, ...links.slice(3)];

export function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="kc-nav-in fixed top-3 inset-x-0 z-50 flex justify-center px-4 sm:px-6">
        <nav
          aria-label="Main"
          className="flex items-center gap-2 sm:gap-5 w-full max-w-[1132px] h-16 whitespace-nowrap pl-5 pr-3 rounded-xl bg-gradient-to-b from-white/75 to-white/55 backdrop-blur-xl backdrop-saturate-150 border border-white/70 text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.9)]"
        >
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="The Khyber Circle, home">
            <img src="/logo.png" alt="The Khyber Circle" width={663} height={231} className="h-11 w-auto" />
          </Link>
          <div className="hidden lg:flex items-center gap-4 xl:gap-5 ml-auto text-[13px] text-black/70">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                aria-current={path === l.href ? "page" : undefined}
                className="hover:text-black transition-colors aria-[current=page]:text-black aria-[current=page]:font-medium"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto lg:ml-0">
            <Link
              href="/join"
              className="inline-flex h-10 items-center px-4 rounded-lg bg-ink text-white text-[13px] font-medium hover:bg-black/80 transition-colors"
            >
              Join the Circle
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="lg:hidden inline-flex w-9 h-9 items-center justify-center rounded-full hover:bg-black/5"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[60] bg-[#0f1115] text-white transition-opacity duration-300 overflow-y-auto ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-6 h-20">
          <img src="/logo-dark.png" alt="The Khyber Circle" width={663} height={231} className="h-10 w-auto" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="w-10 h-10 inline-flex items-center justify-center rounded-full hover:bg-white/10"
            aria-label="Close menu"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        <ul className="px-6 pb-10 pt-4 flex flex-col gap-1">
          {menuLinks.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block -mx-3 px-3 py-1.5 rounded-lg text-3xl font-medium tracking-tight hover:bg-white/10 transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="mt-6">
            <Link
              href="/join"
              onClick={() => setOpen(false)}
              className="inline-flex h-12 items-center px-6 rounded-lg bg-white text-black font-medium"
            >
              Join the Circle
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
