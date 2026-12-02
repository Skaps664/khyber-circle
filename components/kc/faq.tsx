import { Rich } from "./ui";

const faqs = [
  {
    q: "Who can join?",
    a: "Anyone who builds, learns or needs something built in Khyber Pakhtunkhwa: students, founders, developers, designers, companies, government staff and experienced professionals. Joining is free.",
  },
  {
    q: "Do I have to be in Peshawar?",
    a: "No. Peshawar is our home chapter, and from 2027 cities across KP can open chapters. You can join sprints and the Problem Board from anywhere in KP. [Confirm if sprints are online or in person.]",
  },
  {
    q: "What is a sprint?",
    a: "A six-week project where a small team, with a volunteer mentor, builds something for a real problem posted on the Problem Board. It ends with a demo to the person who posted the problem.",
  },
  {
    q: "What is the Problem Board?",
    a: "A public list of real problems from companies, departments and communities, chosen because they are real, can be started in six weeks, have a named owner and can be helped by technology.",
  },
  { q: "Do I need a team to join a sprint?", a: "No. Tell us your skills and we will match you with a team." },
  {
    q: "Who owns what the team builds?",
    a: "Terms are written before the sprint begins. [Confirm the ownership and licence approach with the team.]",
  },
  {
    q: "What happens at a gathering?",
    a: "A welcome, sprint demos, a founder talk, a Hot Seat and open introductions. Every attendee leaves with introductions that we follow up within a week.",
  },
  {
    q: "Is this a pitch event for investors?",
    a: "No. There is no pitching in the room. Investors are welcome as listeners and mentors, and introductions to proven startups come through Investor Relations after a sprint.",
  },
  {
    q: "How do I become a mentor?",
    a: "Choose \"mentor a team\" on the join form. You give one hour a week to one team for six weeks. We brief you on what is expected, and you never need to pitch.",
  },
  {
    q: "How does the government take part?",
    a: "Government offices post public-service problems, name a focal person and agree a written pilot. The Circle is strictly non-partisan.",
  },
  {
    q: "Do sponsors get a say?",
    a: "No. They get visibility and a three-minute spotlight. They do not choose speakers, members or who is shown.",
  },
  { q: "What does it cost?", a: "Nothing for members, students, founders or mentors." },
  {
    q: "What is the Weekly Founder Qissa?",
    a: "A short weekly story from a founder in KP about a real problem and what they tried. It goes out every week. [Confirm launch date.]",
  },
  {
    q: "How do I open a chapter in my city?",
    a: "Apply in February or August. You need three committed people and a host; we explain the vote and the pilot meetup on the Chapters page.",
  },
];

export function FaqList() {
  return (
    <div>
      {faqs.map((f) => (
        <details key={f.q} className="group border-t border-black/10 last:border-b">
          <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="text-lg font-medium tracking-tight">{f.q}</span>
            <span
              className="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-md bg-black/[0.05] group-open:bg-ink group-open:text-white transition-colors"
              aria-hidden="true"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" className="transition-transform group-open:rotate-45">
                <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </span>
          </summary>
          <p className="pb-6 pr-14 text-[15px] leading-relaxed text-black/65">
            <Rich text={f.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
