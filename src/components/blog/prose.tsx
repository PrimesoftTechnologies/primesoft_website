// Building blocks for Insights articles. Server components: articles ship no client JS of their own.
import Link from "next/link";
import type { ReactNode } from "react";
import { RightIcon } from "@/components/icons";

export function Section({ id, title, step, children }: { id: string; title: string; step?: number; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 pt-12 first:pt-0">
      <h2 id={`${id}-title`} className="flex items-start gap-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem] sm:leading-tight">
        {step ? (
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary-50 text-base font-bold text-secondary-700 sm:size-9">
            {step}
          </span>
        ) : null}
        <span>{title}</span>
      </h2>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-base leading-8 text-slate-600 sm:text-[1.0625rem]">{children}</p>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="text-lg leading-8 text-slate-700 sm:text-xl sm:leading-9">{children}</p>;
}

export function A({ href, children }: { href: string; children: ReactNode }) {
  const className =
    "font-semibold text-primary-600 underline decoration-primary-200 decoration-2 underline-offset-4 transition hover:text-primary-700 hover:decoration-primary-500";
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-base leading-7 text-slate-600 sm:text-[1.0625rem]">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-secondary-500" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

type Align = "left" | "right";

export function DataTable({
  caption,
  head,
  rows,
  foot,
  align = [],
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  foot?: ReactNode[];
  /** Per-column alignment; numbers read best right-aligned. */
  align?: Align[];
}) {
  const cellAlign = (i: number) => (align[i] === "right" ? "text-right tabular-nums" : "text-left");
  return (
    <figure className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-[0_6px_18px_rgba(15,23,42,0.05)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[30rem] border-collapse text-sm sm:text-[0.9375rem]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-[#182540] text-white">
              {head.map((cell, i) => (
                <th key={cell} scope="col" className={`px-4 py-3 font-semibold sm:px-5 ${cellAlign(i)}`}>
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, r) => (
              <tr key={r} className="even:bg-slate-50/60">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className={`px-4 py-3 font-medium text-slate-800 sm:px-5 ${cellAlign(i)}`}>
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className={`px-4 py-3 text-slate-600 sm:px-5 ${cellAlign(i)}`}>
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
          {foot ? (
            <tfoot>
              <tr className="border-t-2 border-slate-200 bg-secondary-50/70">
                {foot.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className={`px-4 py-3 font-bold text-slate-900 sm:px-5 ${cellAlign(i)}`}>
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className={`px-4 py-3 font-bold text-slate-900 sm:px-5 ${cellAlign(i)}`}>
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            </tfoot>
          ) : null}
        </table>
      </div>
      <figcaption className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-400 sm:px-5">{caption}</figcaption>
    </figure>
  );
}

export function Callout({ title, children, tone = "info" }: { title: string; children: ReactNode; tone?: "info" | "warning" }) {
  const styles =
    tone === "warning"
      ? "border-secondary-200 bg-secondary-50/70 [&_strong]:text-secondary-800"
      : "border-primary-100 bg-primary-50/70 [&_strong]:text-primary-800";
  return (
    <aside className={`rounded-[20px] border px-5 py-4 sm:px-6 sm:py-5 ${styles}`}>
      <strong className="block text-sm font-bold tracking-wide uppercase">{title}</strong>
      <div className="mt-2 text-[0.9375rem] leading-7 text-slate-600">{children}</div>
    </aside>
  );
}

/** Large figure for a key number, e.g. a worked result. */
export function FigureRow({ items }: { items: { value: string; label: string; tone?: "good" | "bad" | "neutral" }[] }) {
  const toneClass = { good: "text-emerald-600", bad: "text-secondary-600", neutral: "text-slate-900" } as const;
  const cols = ["", "", "sm:grid-cols-2", "sm:grid-cols-3", "sm:grid-cols-4"][items.length] ?? "sm:grid-cols-3";
  return (
    <dl className={`grid gap-px overflow-hidden rounded-[20px] border border-slate-200 bg-slate-200 ${cols}`}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse bg-white px-5 py-4">
          <dt className="mt-1 text-sm leading-5 text-slate-500">{item.label}</dt>
          <dd className={`text-2xl font-bold tabular-nums sm:text-3xl ${toneClass[item.tone ?? "neutral"]}`}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The closing "How this works in Odoo" panel every article ends with. */
export function OdooPanel({ children }: { children: ReactNode }) {
  return (
    <section
      id="in-odoo"
      aria-labelledby="in-odoo-title"
      className="relative mt-14 scroll-mt-28 overflow-hidden rounded-[28px] bg-[#182540] p-6 text-white sm:p-9"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[56px_48px]" />
        <div className="absolute -right-16 -bottom-20 size-72 rounded-full bg-secondary-500/15 blur-3xl" />
      </div>
      <div className="relative">
        <div className="text-xs font-semibold tracking-wide text-secondary-300 uppercase">PrimeSoft Transport Management System</div>
        <h2 id="in-odoo-title" className="mt-2 text-2xl font-bold sm:text-3xl">
          How this works in Odoo
        </h2>
        <div className="mt-5 space-y-4 text-base leading-8 text-slate-300 [&_a]:text-secondary-300 [&_a]:decoration-secondary-400/40 [&_a:hover]:text-secondary-200">
          {children}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/solutions/transport-management-system"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold shadow-lg shadow-primary-500/25 transition-all duration-200 hover:gap-3 hover:bg-primary-700"
          >
            Explore the Transport Management System
            <RightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
