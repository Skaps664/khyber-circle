import type { ReactNode } from "react";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { Reveal } from "./reveal";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen kc-pattern text-ink overflow-x-hidden">
      <Nav />
      <Reveal />
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 border-x border-black/[0.08] bg-paper">
        {children}
        <Footer />
      </div>
    </main>
  );
}
