import { Btn } from "./ui";

export function Cta() {
  return (
    <section className="pb-10">
      <div className="rounded-[20px] sm:rounded-[24px] bg-cream ring-1 ring-black/[0.06] px-7 py-14 sm:p-14 lg:p-20 grid lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8">
          <h2 className="text-[clamp(2.4rem,5.6vw,5rem)] font-semibold tracking-[-0.045em] leading-[1]">
            Bring a problem, a skill <span className="serif italic font-normal">or an afternoon.</span>
          </h2>
          <p className="mt-5 text-[17px] text-black/70">Join the Circle, or tell us what needs building.</p>
        </div>
        <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
          <Btn href="/join">Join the Circle</Btn>
          <Btn href="/problem-board#post" variant="outline">
            Bring a problem
          </Btn>
        </div>
      </div>
    </section>
  );
}
