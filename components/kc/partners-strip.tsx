import Link from "next/link";
import { Section, Eyebrow, H2, Lead, Rich } from "./ui";

export const partnersIntro =
  "The Circle runs on people and institutions who give a room, a problem, an hour or a budget. Everyone here is listed by name, and nobody buys a place on the stage.";

const slots = ["[Host venue]", "[University]", "[Sponsor]"];

export function PartnersStrip() {
  return (
    <Section id="partners" className="border-t border-black/10">
      <div className="grid lg:grid-cols-12 gap-6 items-end">
        <div className="lg:col-span-6">
          <Eyebrow>Partners</Eyebrow>
          <H2 className="mt-3">
            Who builds this <span className="serif italic font-normal">with us</span>
          </H2>
        </div>
        <Lead className="lg:col-span-6 text-[15px]">{partnersIntro}</Lead>
      </div>

      <p className="mt-12 text-xs uppercase tracking-[0.12em] text-black/45">Working with</p>
      <ul data-stagger className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
        <li className="h-28 rounded-xl bg-white ring-1 ring-black/10 flex flex-col items-center justify-center text-center px-4">
          <span className="text-lg font-semibold tracking-tight">NIC Peshawar</span>
          <span className="text-xs text-black/50">National Incubation Centre</span>
        </li>
        {slots.map((s) => (
          <li key={s}>
            <Link
              href="/partners"
              className="h-28 rounded-xl bg-black/[0.03] border border-dashed border-black/20 flex flex-col items-center justify-center text-center px-4 hover:bg-black/[0.07] transition-colors"
            >
              <span className="text-sm font-medium text-black/55">Your name here</span>
              <span className="mt-1 text-xs">
                <Rich text={s} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-black/45">Only show a logo once the partner has agreed in writing.</p>
    </Section>
  );
}
