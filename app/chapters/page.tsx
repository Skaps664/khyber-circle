import type { Metadata } from "next";
import { Shell } from "@/components/kc/shell";
import { PageHead, Section, Eyebrow, H2, Btn, BtnRow, Bullets, DataTable, Steps, Lead, Rich } from "@/components/kc/ui";

export const metadata: Metadata = { title: "Chapters" };

const status = [
  ["Peshawar", "Home chapter. Running monthly meetups from December 2026.", true],
  ["Swat", "Interest list open. Applications from February 2027. [Update if already running.]", false],
  ["Mardan", "Interest list open. Applications from February 2027.", false],
  ["Abbottabad", "Interest list open. Applications from February 2027.", false],
  ["Your city", "Apply in February or August 2027.", false],
] as const;

export default function ChaptersPage() {
  return (
    <Shell>
      <PageHead
        eyebrow="Chapters"
        title={<>The same table, in <span className="serif italic font-normal">every city of KP.</span></>}
        intro="Peshawar is where the Circle starts. From mid-2027 cities across Khyber Pakhtunkhwa can open their own chapter, run by people who live there, using the same format, the same Problem Board and the same standard for how people are shown."
        aside={
          <img
            src="/images/kp/kp-art.webp"
            alt="3D illustration of the Bab-e-Khyber gate, snow peaks and the letters KPK rising out of a map of Khyber Pakhtunkhwa"
            className="mx-auto h-[360px] w-auto aspect-[1664/1700] object-cover object-top [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_72%)]"
          />
        }
      />

      <Section>
        <Eyebrow>Where we are today</Eyebrow>
        <H2 className="mt-3">Chapter status</H2>
        <ul data-stagger className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {status.map(([city, text, live]) => (
            <li key={city} className={`rounded-xl p-5 ring-1 ${live ? "bg-ink text-white ring-ink" : "bg-cream ring-black/[0.06]"}`}>
              <span className={`inline-flex h-6 items-center px-2 rounded text-[11px] font-medium ${live ? "bg-white/15 text-white" : "bg-black/[0.06]"}`}>
                {live ? "Running" : "Interest list"}
              </span>
              <p className="mt-4 text-lg font-semibold tracking-tight">{city}</p>
              <p className={`mt-1 text-sm leading-relaxed ${live ? "text-white/70" : "text-black/60"}`}>
                <Rich text={text} />
              </p>
            </li>
          ))}
        </ul>
        <BtnRow>
          <Btn href="mailto:contact@khybercircle.com?subject=Apply%20to%20open%20a%20chapter">Apply to open a chapter</Btn>
          <Btn href="mailto:contact@khybercircle.com?subject=Chapter%20interest%20list" variant="outline">
            Join the interest list for your city
          </Btn>
        </BtnRow>
        <p className="mt-4 text-sm text-black/55">
          Not sure your city is ready? A chapter needs three committed people, one host and one meetup. We help with the rest.
        </p>
      </Section>

      <Section className="border-t border-black/10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>What a chapter is</Eyebrow>
            <H2 className="mt-3">A local team, not a separate organisation</H2>
          </div>
          <Lead className="lg:col-span-8 text-[17px] text-black/75">
            A chapter is a local team that runs the Circle&rsquo;s monthly Builders Meetup in its own city, collects local
            problems for the Problem Board, and connects its universities, companies and government offices to the same
            sprints as everyone else. It is not a separate organisation. It uses the Circle&rsquo;s name, logo and code of
            conduct as they are given.
          </Lead>
        </div>
      </Section>

      <Section className="border-t border-black/10">
        <Eyebrow>How a city opens a chapter</Eyebrow>
        <H2 className="mt-3">Five steps</H2>
        <Steps
          items={[
            { t: "Apply", d: "Applications open twice a year, in February and August. Any group of three or more people from a city can apply. The form asks who you are, what is already happening in your city and which university, company or office will host." },
            { t: "Review", d: "The Board of Founding Directors and the City Chapters Director review every application and reply in writing within a month." },
            { t: "City vote", d: "Registered Circle members from that city vote on whether to open the chapter. [Minimum number of voters to confirm.]" },
            { t: "Pilot meetup", d: "The city runs one meetup with the Circle's help, using the written run of show." },
            { t: "Chapter opens", d: "After a successful pilot the chapter is announced, and the first President and Vice President are named." },
          ]}
        />
      </Section>

      <Section className="border-t border-black/10">
        <Eyebrow>Who runs a chapter</Eyebrow>
        <H2 className="mt-3">Four roles</H2>
        <DataTable
          head={["Role", "What they do"]}
          rows={[
            ["President", "Leads the chapter for one year. Reports to the City Chapters Director. Equal to a Manager in the main teams."],
            ["Vice President", "Leads one area of the chapter's work for one year, such as events or partners. Equal to a Lead."],
            ["Chapter Coordinator", "Runs the day-to-day: venue, registration, follow-up."],
            ["Members", "Anyone living in the city who joins and attends."],
          ]}
        />
        <Lead className="mt-8 text-[15px]">
          Chapter leaders are invited by the Board at first. Once a chapter has 15 active members, leaders are voted in by
          members. Every leader serves one year with a named deputy, and hands over at the anniversary. An active member is
          someone who has been to at least two of the last four meetups.
        </Lead>
      </Section>

      <Section className="border-t border-black/10">
        <Eyebrow>What a chapter gets, and what it gives back</Eyebrow>
        <H2 className="mt-3">A fair exchange</H2>
        <DataTable
          head={["The chapter gets", "The chapter gives"]}
          rows={[
            ["The format, run of show and guest list support for every meetup", "One meetup a month, run to the written plan"],
            ["A seat for its students, founders and companies on every sprint", "Local problems for the Problem Board"],
            ["Mentors and speakers from the wider network", "Local sponsors and host venues, signed through the Circle"],
            ["The Circle's name, logo and tools", "A short monthly report on the scorecard"],
          ]}
        />
        <div className="mt-12 max-w-2xl">
          <Eyebrow>Who decides what</Eyebrow>
          <Bullets
            items={[
              "The Board decides the name, logo and code of conduct, and signs every sponsor. Chapters do not take money in the Circle's name.",
              "The chapter decides its speakers and agenda inside the standard meetup format.",
              "Any chapter lead can enforce the code of conduct on the spot.",
            ]}
          />
        </div>
      </Section>
    </Shell>
  );
}
