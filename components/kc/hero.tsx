export function Hero() {
  return (
    <section id="top" className="pt-[88px]">
      <div className="-mx-4 sm:-mx-6">
        <div className="relative overflow-hidden h-[380px] sm:h-[520px] lg:h-[600px]">
          <div className="absolute inset-0 kc-hero-media">
          <img
            src="/images/kp/base-camp.webp"
            alt="Two men sitting on chairs at a small table on a mountain meadow, snow peaks behind"
            className="absolute inset-0 w-full h-full object-cover object-[50%_72%] kc-parallax"
            fetchPriority="high"
          />
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 pt-10 sm:pt-14 pb-14 sm:pb-16 items-end">
        <h1 style={{ ["--kc-d" as string]: "350ms" }} className="kc-hero-line lg:col-span-7 text-[clamp(3rem,7.4vw,6.25rem)] font-semibold tracking-[-0.045em] leading-[0.95]">
          Welcome in.
          <br />
          <span className="serif italic font-normal">Build together.</span>
        </h1>
        <p style={{ ["--kc-d" as string]: "600ms" }} className="kc-hero-line lg:col-span-5 text-[17px] leading-relaxed text-black/65 max-w-md">
          One table for the students, founders, companies and government of Khyber Pakhtunkhwa.
        </p>
      </div>
    </section>
  );
}
