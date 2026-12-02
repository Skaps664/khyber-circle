import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/** Renders text, turning any [square bracket] placeholder into a visible amber tag. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? <Ph key={i}>{p.slice(1, -1)}</Ph> : <Fragment key={i}>{p}</Fragment>
      )}
    </>
  );
}

export function Ph({ children }: { children: ReactNode }) {
  return (
    <span
      title="Placeholder: to be confirmed before launch"
      className="rounded bg-amber-100 px-1 text-amber-900 ring-1 ring-amber-300/70 [box-decoration-break:clone]"
    >
      [{children}]
    </span>
  );
}

/** Internal note for the team, visible until the content is final. */
export function TeamNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 ring-1 ring-amber-200">
      <span className="font-semibold">Note for the team:</span> {children}
    </p>
  );
}

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 sm:py-24 ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm text-black/50 ${className}`}>{children}</p>;
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-balance ${className}`}>
      {children}
    </h2>
  );
}

export function H3({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h3 className={`text-xl sm:text-2xl font-semibold tracking-tight ${className}`}>{children}</h3>;
}

export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[16px] leading-relaxed text-black/65 max-w-2xl ${className}`}>{children}</p>;
}

type BtnProps = {
  href?: string;
  children: ReactNode;
  variant?: "dark" | "outline" | "light";
  disabledNote?: string;
};

const btnBase = "inline-flex h-11 items-center gap-2 px-5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap";
const btnVariants = {
  dark: "bg-ink text-white hover:bg-lime hover:text-black",
  outline: "border border-black/20 hover:border-black hover:bg-black/[0.03]",
  light: "bg-white text-black hover:bg-white/85",
};

export function Btn({ href, children, variant = "dark", disabledNote }: BtnProps) {
  const cls = `${btnBase} ${btnVariants[variant]}`;
  if (disabledNote || !href) {
    return (
      <span aria-disabled="true" title={disabledNote} className={`${btnBase} border border-dashed border-black/25 text-black/45 cursor-not-allowed`}>
        {children}
        {disabledNote ? <span className="text-xs font-normal">({disabledNote})</span> : null}
      </span>
    );
  }
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

export function BtnRow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mt-8 flex flex-wrap items-center gap-2 ${className}`}>{children}</div>;
}

/** Table on wide screens, stacked cards on phones. First column is the row title. */
export function DataTable({ head, rows, className = "" }: { head: string[]; rows: string[][]; className?: string }) {
  return (
    <div className={`mt-10 ${className}`}>
      <table className="hidden md:table w-full text-left text-[15px] border-collapse">
        <thead>
          <tr className="border-b border-black/20">
            {head.map((h) => (
              <th key={h} scope="col" className="py-3 pr-6 text-xs font-medium uppercase tracking-[0.1em] text-black/45 align-bottom">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-black/10 align-top">
              {r.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="py-5 pr-6 font-semibold tracking-tight">
                    <Rich text={c} />
                  </th>
                ) : (
                  <td key={i} className="py-5 pr-6 leading-relaxed text-black/70">
                    <Rich text={c} />
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="md:hidden space-y-3">
        {rows.map((r) => (
          <li key={r[0]} className="rounded-xl bg-cream ring-1 ring-black/[0.06] p-5">
            <p className="font-semibold tracking-tight">
              <Rich text={r[0]} />
            </p>
            <dl className="mt-3 space-y-2.5">
              {r.slice(1).map((c, i) => (
                <div key={i}>
                  <dt className="text-[11px] uppercase tracking-[0.1em] text-black/45">{head[i + 1]}</dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-black/75">
                    <Rich text={c} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Steps({ items, className = "" }: { items: { t: string; d: string }[]; className?: string }) {
  return (
    <ol data-stagger className={`mt-10 grid gap-3 sm:grid-cols-2 ${items.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"} ${className}`}>
      {items.map((s, i) => (
        <li key={s.t} className="rounded-xl bg-cream ring-1 ring-black/[0.06] p-5 flex flex-col">
          <span className="self-start inline-flex h-7 items-center px-2.5 rounded-md bg-black/[0.06] text-xs font-semibold tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="mt-5 font-semibold tracking-tight leading-snug">{s.t}</p>
          <p className="mt-2 text-sm leading-relaxed text-black/60">
            <Rich text={s.d} />
          </p>
        </li>
      ))}
    </ol>
  );
}

export function Bullets({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`mt-6 space-y-3 ${className}`}>
      {items.map((b) => (
        <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-black/75">
          <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-black/40 shrink-0" aria-hidden="true" />
          <span>
            <Rich text={b} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Top of an inner page: clears the fixed nav. */
export function PageHead({
  eyebrow,
  title,
  intro,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <header className="pt-32 sm:pt-40 pb-12 sm:pb-16 border-b border-black/10">
      <div className={aside ? "grid lg:grid-cols-12 gap-10 items-end" : ""}>
        <div className={aside ? "lg:col-span-7" : ""}>
          <Eyebrow className="kc-hero-line">{eyebrow}</Eyebrow>
          <h1 style={{ ["--kc-d" as string]: "120ms" }} className="kc-hero-line mt-4 text-[clamp(2.4rem,5.4vw,4.5rem)] font-semibold tracking-[-0.04em] leading-[1.02] text-balance max-w-[18ch]">
            {title}
          </h1>
          {intro ? <Lead className="mt-6 kc-hero-line [--kc-d:260ms]">{intro}</Lead> : null}
          {children ? <div className="kc-hero-line [--kc-d:380ms]">{children}</div> : null}
        </div>
        {aside ? <div className="lg:col-span-5 kc-hero-line [--kc-d:300ms]">{aside}</div> : null}
      </div>
    </header>
  );
}
