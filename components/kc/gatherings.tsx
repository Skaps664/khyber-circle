import Link from "next/link";
import { Section, Eyebrow, H2, Lead, Btn, Rich } from "./ui";

export const gatheringsIntro =
  "Every gathering is run from a written plan, with a named person for each job. Come to listen, to show something, or to ask for help. One rule in the room: no pitching. Introductions happen afterwards.";

/** The large "Next up" card, used on the home page and the Gatherings page. */
export function NextUp() {
  return (
    <div>
      <div className="rounded-xl bg-ink text-white p-6 sm:p-8">
        <span className="inline-flex h-7 items-center gap-2 px-2.5 rounded-md bg-white/10 text-white text-xs font-medium"><span className="w-1.5 h-1.5 rounded-full bg-lime" aria-hidden="true" />Next up</span>
        <p className="mt-5 text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] leading-tight">
          Professionals Circle
        </p>
        <p className="mt-2 text-[15px] text-white/70">
          <Rich text="December 2026 · Peshawar · with NIC Peshawar · [exact date, time and venue]" />
        </p>
        <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-white/45">Who</dt>
            <dd className="mt-1 text-white/85">
              <Rich text="Industry experts, senior professionals and people from government and investors, 25 to 40 seats. [Confirm number.]" />
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-white/45">What happens</dt>
            <dd className="mt-1 text-white/85">
              A session with senior industry professionals on real operating problems, followed by an open Builders
              Meetup where students, founders and companies meet and form the first teams.
            </dd>
          </div>
        </dl>
        <div className="mt-7 flex flex-wrap gap-2">
          <Btn href="/join" variant="light">
            Request a seat
          </Btn>
          <span
            aria-disabled="true"
            title="Available once the exact date is confirmed"
            className="inline-flex h-11 items-center px-5 rounded-lg border border-dashed border-white/30 text-sm text-white/50 cursor-not-allowed"
          >
            Add to calendar
          </span>
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-black/55">
        Seats are given in the order of request, and the same form is used by everyone. Sponsors do not choose who
        attends or who speaks.
      </p>
    </div>
  );
}

export function GatheringsTeaser() {
  return (
    <Section id="gatherings" className="border-t border-black/10">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <Eyebrow>Upcoming gatherings</Eyebrow>
          <H2 className="mt-3">
            Come and <span className="serif italic font-normal">sit down</span>
          </H2>
          <Lead className="mt-5 text-[15px]">{gatheringsIntro}</Lead>
          <figure className="mt-8 overflow-hidden rounded-lg">
            <img
              src="/images/kp/class-circle.jpg"
              alt="Men sitting in a circle on rope charpais on a hillside in front of a mud-brick house, in conversation"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover transition-transform duration-[1600ms] ease-out hover:scale-[1.04]"
            />
          </figure>
          <Link href="/gatherings" className="mt-6 inline-block text-sm font-medium underline underline-offset-4 hover:text-black/70">
            All gatherings and the calendar →
          </Link>
        </div>
        <div className="lg:col-span-7">
          <NextUp />
        </div>
      </div>
    </Section>
  );
}
