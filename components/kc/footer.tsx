import Link from "next/link";
import { Rich } from "./ui";

const cols = [
  {
    title: "For you",
    links: [
      ["Students", "/#who"],
      ["Founders", "/#who"],
      ["Companies", "/#who"],
      ["Government", "/#who"],
      ["Mentors", "/#who"],
    ],
  },
  {
    title: "The Circle",
    links: [
      ["Problem Board", "/problem-board"],
      ["Sprints", "/sprints"],
      ["Gatherings", "/gatherings"],
      ["Chapters", "/chapters"],
      ["Partners", "/partners"],
      ["Roadmap", "/roadmap"],
      ["FAQ", "/faq"],
    ],
  },
  {
    title: "Follow",
    links: [
      ["Instagram @thekhybercircle", "https://www.instagram.com/thekhybercircle/"],
      ["contact@khybercircle.com", "mailto:contact@khybercircle.com"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="-mx-4 sm:-mx-6">
      <div className="relative overflow-hidden bg-cream">
        <div className="relative z-10 px-4 sm:px-6 pt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <img src="/logo.png" alt="The Khyber Circle" width={663} height={231} className="h-14 w-auto" />
            <p className="mt-4 text-lg font-semibold tracking-tight">
              Welcome in. <span className="serif italic font-normal">Build together.</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-black/65 max-w-xs">
              Bringing technology to the table in Khyber Pakhtunkhwa, so students, founders, companies and
              government can solve real problems together.
            </p>
            <Link
              href="/join"
              className="mt-5 inline-flex h-10 items-center px-5 rounded-lg bg-black text-white text-sm font-medium hover:bg-black/80 transition-colors"
            >
              Join the Circle
            </Link>
          </div>
          {cols.map((c) => (
            <div key={c.title} className={c.title === "Follow" ? "lg:col-span-3" : "lg:col-span-2"}>
              <p className="text-sm font-medium">{c.title}</p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("/") ? (
                      <Link href={href} className="text-sm text-black/65 hover:text-black transition-colors">
                        {label}
                      </Link>
                    ) : (
                      <a href={href} className="text-sm text-black/65 hover:text-black transition-colors break-words">
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="lg:col-span-2">
            <p className="text-sm font-medium">Based in</p>
            <p className="mt-4 text-sm text-black/65">Peshawar, Khyber Pakhtunkhwa</p>
          </div>
        </div>

        <div className="relative z-10 px-4 sm:px-6 mt-14 flex flex-col sm:flex-row justify-between gap-2 text-xs text-black/45">
          <p>© 2026 The Khyber Circle · Made in Peshawar</p>
          <p>
            <Rich text="[Credit illustrations and photographers by name.]" />
          </p>
        </div>

        <div className="relative mt-4 aspect-[2576/1455]">
          <img
            src="/images/kp/chai-illustration.jpg"
            alt="Illustrated poster of a tea seller pouring chai beside green and white kettles, mountains behind, captioned Peshawar, KPK, Pakistan"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 top-0 h-12 sm:h-20 bg-gradient-to-b from-cream to-transparent" />
        </div>
      </div>
    </footer>
  );
}
