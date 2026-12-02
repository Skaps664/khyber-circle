import { Section, Eyebrow, H2 } from "./ui";

const numbers = [
  { v: "160+", l: "startups incubated at NIC Peshawar", src: "NIC Peshawar / LMKT" },
  { v: "PKR 700M+", l: "raised by those startups", src: "NIC Peshawar / LMKT" },
  { v: "34", l: "public universities in KP (40+ in total)", src: "KP Government / Dawn" },
  { v: "243", l: "PSEB-registered IT firms in KP", src: "PSEB via TechJuice, May 2025" },
];

export function Glance() {
  return (
    <Section id="glance">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <Eyebrow>KP at a glance</Eyebrow>
          <H2 className="mt-3">
            The talent is here. <span className="serif italic font-normal">The connection is not.</span>
          </H2>
          <p className="mt-5 text-[15px] leading-relaxed text-black/65 max-w-md">
            The gap is not talent. It is that the people who need software, the people who can build it and the
            people who guide them rarely sit in the same room.
          </p>
          <div className="mt-8 rounded-lg overflow-hidden relative aspect-square">
            <img
              src="/images/kp/kp-map-illustration.jpg"
              alt="Map of Khyber Pakhtunkhwa in blue carpet patterns, captioned: The land of mountains, culture, and endless possibilities"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-lg bg-ink text-white p-6 sm:p-10">
            <p className="text-sm text-white/60">Share of Pakistan&rsquo;s people</p>
            <div className="mt-6 flex items-end gap-4">
              <span className="text-[clamp(4rem,10vw,7.5rem)] font-semibold tracking-[-0.05em] leading-none tabular-nums text-white">
                17%
              </span>
              <span className="pb-3 text-sm text-white/70 max-w-[18ch]">of Pakistan&rsquo;s people live in Khyber Pakhtunkhwa</span>
            </div>
            <div
              className="mt-8 h-3 rounded-full bg-white/10 overflow-hidden"
              role="img"
              aria-label="About 17 percent of Pakistan's people live in Khyber Pakhtunkhwa"
            >
              <div className="h-full w-[17%] rounded-full bg-lime" />
            </div>
            <div className="mt-2 flex justify-between text-[11px] text-white/45">
              <span>Khyber Pakhtunkhwa</span>
              <span>Pakistan</span>
            </div>
            <p className="mt-8 text-[15px] leading-relaxed text-white/75 max-w-lg">
              About one in six Pakistanis, with more than 40 universities across the province.
            </p>
          </div>

          <dl data-stagger className="mt-3 grid sm:grid-cols-2 gap-3">
            {numbers.map((n) => (
              <div key={n.l} className="rounded-lg bg-cream p-6">
                <dd className="text-4xl font-semibold tracking-[-0.03em] tabular-nums">{n.v}</dd>
                <dt className="mt-2 text-sm text-black/70">{n.l}</dt>
                <p className="mt-4 text-[11px] text-black/40">Source: {n.src}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
