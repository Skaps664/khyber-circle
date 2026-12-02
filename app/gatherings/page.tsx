import type { Metadata } from "next";
import { Shell } from "@/components/kc/shell";
import { PageHead, Section, Eyebrow, H2, Btn, DataTable, Steps, Lead, Rich } from "@/components/kc/ui";
import { NextUp, gatheringsIntro } from "@/components/kc/gatherings";

export const metadata: Metadata = { title: "Gatherings" };

// Calendar entries, sorted by date before rendering.
const calendar: { sort: string; date: string; gathering: string; city: string; host: string; seats: string }[] = [
  {
    sort: "2026-12",
    date: "December 2026 [exact date]",
    gathering: "Professionals Circle",
    city: "Peshawar",
    host: "NIC Peshawar",
    seats: "[25 to 40]",
  },
];

export default function GatheringsPage() {
  const rows = [...calendar].sort((a, b) => a.sort.localeCompare(b.sort));
  return (
    <Shell>
      <PageHead
        eyebrow="Upcoming gatherings"
        title={<>Come and <span className="serif italic font-normal">sit down</span></>}
        intro={gatheringsIntro}
        aside={
          <img
            src="/images/kp/class-circle.jpg"
            alt="Men sitting in a circle on rope charpais on a hillside in front of a mud-brick house, in conversation"
            className="w-full aspect-[4/3] object-cover rounded-lg"
          />
        }
      />

      <Section>
        <NextUp />
      </Section>

      <Section className="border-t border-black/10">
        <Eyebrow>The four kinds of gathering</Eyebrow>
        <H2 className="mt-3">Monthly, quarterly, yearly</H2>
        <DataTable
          head={["Gathering", "When", "Who is in the room", "What happens"]}
          rows={[
            ["Builders Meetup", "Monthly, mid-month", "Anyone building in KP", "Sprint demos, a founder talk, a Hot Seat where one founder asks the room for help, and open introductions"],
            ["Professionals Circle", "Quarterly", "Industry experts, by request (25 to 40 seats)", "Experts respond to real problems brought by teams; every guest leaves with agreed introductions"],
            ["Showcase", "Quarterly", "Everyone, plus problem owners and investors", "Teams from all four groups show what they built, judged by an independent jury"],
            ["KP Builds", "Yearly, on the anniversary", "Open", "The year's best work presented to the public; leaders hand over"],
          ]}
        />
        <p className="mt-6 text-[15px] text-black/70">
          <span className="font-semibold">Weekly:</span>{" "}
          <Rich text="Weekly Founder Qissa (a short story from a founder, published every week). [Confirm format and name of the first episode.]" />
        </p>
      </Section>

      <Section className="border-t border-black/10">
        <Eyebrow>A Builders Meetup, step by step</Eyebrow>
        <H2 className="mt-3">What an evening looks like</H2>
        <Steps
          items={[
            { t: "Welcome", d: "Tea, introductions and a seat for everyone." },
            { t: "Sprint demos", d: "Teams show what they built, with the problem owner in the room." },
            { t: "Founder talk", d: "One founder shares a real problem and what they tried." },
            { t: "Hot Seat", d: "One founder asks the room for help for ten minutes." },
            { t: "Introductions", d: "Everyone leaves with agreed introductions, followed up within a week." },
          ]}
        />
      </Section>

      <Section id="calendar" className="border-t border-black/10">
        <Eyebrow>Calendar</Eyebrow>
        <H2 className="mt-3">Dates</H2>
        {rows.length ? (
          <ul className="mt-8 border-t border-black/15">
            {rows.map((r) => (
              <li key={r.sort + r.gathering} className="grid md:grid-cols-12 gap-2 md:gap-4 items-center py-5 border-b border-black/10">
                <span className="md:col-span-3 text-sm"><Rich text={r.date} /></span>
                <span className="md:col-span-3 font-semibold tracking-tight">{r.gathering}</span>
                <span className="md:col-span-2 text-sm text-black/65">{r.city}</span>
                <span className="md:col-span-2 text-sm text-black/65">{r.host} · <Rich text={r.seats} /> seats</span>
                <span className="md:col-span-2 md:text-right"><Btn href="/join">Request a seat</Btn></span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-lg">The next date is being confirmed. Join the Circle and we will tell you first.</p>
        )}
      </Section>

      <Section className="border-t border-black/10">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Eyebrow>Past gatherings</Eyebrow>
            <H2 className="mt-3">What we have done so far</H2>
            <Lead className="mt-5 text-[15px]">
              <Rich text="Our first meetup has taken place. [Add date, venue, number of people and two or three photographs or a short recap.] Past gatherings are listed with a one-paragraph recap and the introductions that followed." />
            </Lead>
          </div>
          <div className="rounded-xl bg-cream ring-1 ring-black/[0.06] p-6 sm:p-10">
            <Eyebrow>Host a gathering</Eyebrow>
            <p className="mt-4 text-[17px] leading-relaxed">
              Have a venue, a company or a university that can host a meetup? We provide the format, the run of show
              and the guests. You provide the room and a welcome.
            </p>
            <div className="mt-6">
              <Btn href="mailto:contact@khybercircle.com?subject=Offer%20a%20venue">Offer a venue</Btn>
            </div>
          </div>
        </div>
      </Section>
    </Shell>
  );
}
