"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import Notify from "@/components/notify";
import { LayersIcon, RightIcon } from "@/components/icons";
import { capabilities, type Capability } from "@/constants/transport-management";

const TmsCapabilities = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = capabilities[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    let next: number | null = null;
    if (event.key in keys) next = (activeIndex + keys[event.key] + capabilities.length) % capabilities.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = capabilities.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="scroll-mt-24 bg-[#f8fafc] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="flex justify-center">
            <Notify className="w-fit border-none bg-primary-50 text-primary-800">
              <LayersIcon className="size-4 text-primary-700" />
              What the System Does
            </Notify>
          </div>
          <h2 id="capabilities-title" className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Built Around <span className="text-primary-600">How Transport Works</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500">
            Seven areas of the business, one connected system. Choose an area to see what your team gets.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[16rem_1fr] lg:gap-8">
          <div
            role="tablist"
            aria-label="System capabilities"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {capabilities.map((capability, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={capability.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`capability-tab-${capability.id}`}
                  aria-selected={selected}
                  aria-controls={`capability-panel-${capability.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 lg:px-5 lg:py-4 ${
                    selected
                      ? "border-primary-200 bg-white text-primary-700 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
                      : "border-transparent text-slate-500 hover:bg-white hover:text-slate-900"
                  }`}
                >
                  <span
                    className={`hidden size-6 items-center justify-center rounded-md text-[11px] font-bold transition lg:flex ${
                      selected ? "bg-secondary-500 text-white" : "bg-slate-200 text-slate-500 group-hover:bg-slate-300"
                    }`}
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span className="whitespace-nowrap">{capability.tab}</span>
                </button>
              );
            })}
          </div>

          <div className="relative lg:min-h-[34rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`capability-panel-${active.id}`}
                aria-labelledby={`capability-tab-${active.id}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.07)] focus-visible:outline-2 focus-visible:outline-primary-500 xl:grid-cols-[1.05fr_1fr]"
              >
                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <h3 className="text-2xl font-bold text-slate-900">{active.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">{active.summary}</p>
                  <ul className="mt-6 space-y-3">
                    {active.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <CheckIcon />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  {active.note ? (
                    <p className="mt-6 rounded-xl border border-secondary-100 bg-secondary-50/70 px-4 py-3 text-xs leading-5 text-secondary-800">
                      {active.note}
                    </p>
                  ) : null}
                  {active.guide ? (
                    <Link
                      href={active.guide.href}
                      className="mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-semibold text-primary-600 transition-all hover:gap-3 hover:text-primary-700"
                    >
                      Guide: {active.guide.label}
                      <RightIcon className="size-4 shrink-0" />
                    </Link>
                  ) : null}
                </div>

                <div className="relative border-t border-slate-100 bg-[linear-gradient(180deg,#182540_0%,#1c2943_100%)] p-5 sm:p-8 xl:border-t-0 xl:border-l">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[40px_34px]" aria-hidden="true" />
                  <div className="relative flex h-full flex-col justify-center">
                    <CapabilityScreen id={active.id} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- Illustrative screens: simplified views of what each team sees ---------- */

function Screen({ title, badge, children, footnote = "Illustrative figures" }: { title: string; badge?: ReactNode; children: ReactNode; footnote?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white text-slate-900 shadow-2xl" aria-label={`Illustration: ${title}`}>
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex gap-1" aria-hidden="true">
            <span className="size-2 rounded-full bg-slate-200" />
            <span className="size-2 rounded-full bg-slate-200" />
            <span className="size-2 rounded-full bg-slate-200" />
          </span>
          <span className="text-xs font-bold text-slate-700">{title}</span>
        </div>
        {badge}
      </div>
      <div className="p-4 text-xs sm:text-[13px]">{children}</div>
      <figcaption className="border-t border-slate-100 px-4 py-2 text-[10px] text-slate-400">{footnote}</figcaption>
    </figure>
  );
}

function Pill({ tone, children }: { tone: "ok" | "warn" | "bad" | "info"; children: ReactNode }) {
  const tones = {
    ok: "bg-emerald-50 text-emerald-700",
    warn: "bg-secondary-50 text-secondary-700",
    bad: "bg-red-50 text-red-700",
    info: "bg-primary-50 text-primary-700",
  } as const;
  return <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>;
}

function Row({ label, value, status }: { label: string; value?: string; status?: ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-3 py-2">
      <span className="text-slate-600">{label}</span>
      <span className="flex items-center gap-2 text-right font-semibold tabular-nums">
        {value}
        {status}
      </span>
    </li>
  );
}

function Bar({ label, value, percent, color }: { label: string; value: string; percent: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-slate-600">
        <span>{label}</span>
        <span className="font-semibold text-slate-900 tabular-nums">{value}</span>
      </div>
      <div className="mt-1.5 h-2 rounded-full bg-slate-100">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function CapabilityScreen({ id }: { id: Capability["id"] }) {
  switch (id) {
    case "orders":
      return (
        <Screen title="Fuel cargo order · Dar es Salaam → Lubumbashi" badge={<Pill tone="info">Rate per litre</Pill>}>
          <div className="space-y-4">
            <Bar label="Ordered" value="900,000 L" percent={100} color="bg-slate-300" />
            <Bar label="Nominated" value="900,000 L" percent={100} color="bg-primary-500" />
            <Bar label="Loaded" value="612,000 L" percent={68} color="bg-secondary-400" />
            <Bar label="Received" value="396,000 L" percent={44} color="bg-emerald-500" />
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
            <span className="text-slate-600">Trucks still on the road</span>
            <span className="text-base font-bold">6</span>
          </div>
        </Screen>
      );
    case "compliance":
      return (
        <Screen title="Dispatch check · Truck 14 + 2 trailers" badge={<Pill tone="bad">Dispatch blocked</Pill>}>
          <ul className="divide-y divide-slate-100">
            <Row label="Driver's licence" status={<Pill tone="ok">Valid</Pill>} />
            <Row label="Driver's passport" status={<Pill tone="ok">Valid</Pill>} />
            <Row label="Truck licence & insurance" status={<Pill tone="ok">Valid</Pill>} />
            <Row label="Trailer 14B permit" status={<Pill tone="bad">Expires before trip ends</Pill>} />
            <Row label="Last inspection" status={<Pill tone="ok">Passed</Pill>} />
          </ul>
          <div className="mt-3 rounded-xl border border-dashed border-slate-300 px-3 py-2.5 text-slate-500">
            <span className="font-semibold text-slate-700">Manager release:</span> written reason required, kept on the trip
          </div>
        </Screen>
      );
    case "fuel":
      return (
        <Screen title="Fuel plan · round trip allowance 1,463 L" badge={<Pill tone="warn">1 receipt to review</Pill>}>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              ["Stop 1", "600 L"],
              ["Stop 2", "463 L"],
              ["Stop 3", "400 L"],
            ].map(([stop, litres]) => (
              <div key={stop} className="rounded-xl bg-slate-50 px-2 py-2">
                <div className="text-[10px] text-slate-400">{stop}</div>
                <div className="font-bold tabular-nums">{litres}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">Receipt checks</div>
          <ul className="divide-y divide-slate-100">
            <Row label="Litres against order" status={<Pill tone="ok">Pass</Pill>} />
            <Row label="Price per litre" status={<Pill tone="ok">Pass</Pill>} />
            <Row label="Receipt number" status={<Pill tone="bad">Already used</Pill>} />
            <Row label="Approved station · odometer · copy" status={<Pill tone="ok">Pass</Pill>} />
          </ul>
        </Screen>
      );
    case "tracking":
      return (
        <Screen title="Trip stages · time allowed vs actual" badge={<Pill tone="warn">3 trucks at borders</Pill>}>
          <ul className="divide-y divide-slate-100">
            <Row label="Loading" value="1 / 1 day" status={<Pill tone="ok">On time</Pill>} />
            <Row label="Release" value="1 / 1 day" status={<Pill tone="ok">On time</Pill>} />
            <Row label="Transit to border" value="3 / 3 days" status={<Pill tone="ok">On time</Pill>} />
            <Row label="Border clearance" value="4 / 2 days" status={<Pill tone="bad">Over · agent</Pill>} />
            <Row label="Offloading" value="–" status={<Pill tone="info">Next</Pill>} />
          </ul>
          <div className="mt-3 grid grid-cols-4 gap-1.5 text-center text-[10px] text-slate-500">
            {["Arrived", "Docs in", "Cleared", "Left"].map((step, i) => (
              <div key={step} className={`rounded-lg px-1 py-1.5 ${i < 2 ? "bg-primary-50 font-semibold text-primary-700" : "bg-slate-50"}`}>
                {step}
              </div>
            ))}
          </div>
        </Screen>
      );
    case "workshop":
      return (
        <Screen title="Job card · defects from inspection" badge={<Pill tone="warn">Awaiting part</Pill>}>
          <ol className="flex items-center justify-between gap-1 text-center text-[10px] font-semibold">
            {["Inspection", "Job card", "Store", "Purchasing"].map((step, i) => (
              <li key={step} className="flex flex-1 items-center gap-1">
                <span className={`w-full rounded-lg px-1 py-2 ${i < 2 ? "bg-[#182540] text-white" : i === 2 ? "bg-secondary-50 text-secondary-700" : "bg-slate-50 text-slate-500"}`}>
                  {step}
                </span>
                {i < 3 ? <span className="text-slate-300" aria-hidden="true">›</span> : null}
              </li>
            ))}
          </ol>
          <div className="mt-4 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">Tyre · serial TY-0912</div>
          <ul className="divide-y divide-slate-100">
            <Row label="Wheel position" value="Axle 2 · left outer" />
            <Row label="Kilometres covered" value="48,200 km" />
            <Row label="Cost per kilometre" value="USD 0.011" />
          </ul>
        </Screen>
      );
    case "costs":
      return (
        <Screen title="Driver settlement · trip closed" badge={<Pill tone="ok">Agent bill matched</Pill>}>
          <ul className="divide-y divide-slate-100">
            <Row label="Spent from own cash" value="TZS 180,000" />
            <Row label="Owed to the company" value="− TZS 50,000" />
          </ul>
          <div className="mt-2 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2.5 text-emerald-800">
            <span>Company pays driver</span>
            <span className="text-base font-bold tabular-nums">TZS 130,000</span>
          </div>
          <div className="mt-4 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">Clearing agent</div>
          <ul className="divide-y divide-slate-100">
            <Row label="Purchase order from trip" value="USD 750" />
            <Row label="Agent's bill" value="USD 750" status={<Pill tone="ok">Matched</Pill>} />
          </ul>
        </Screen>
      );
    case "invoicing":
      return (
        <Screen title="Trip profit · reported in USD" badge={<Pill tone="info">TZS · ZMW · CDF → USD</Pill>} footnote="Worked example from our trip-profit guide">
          <ul className="divide-y divide-slate-100">
            <Row label="Revenue (outbound + return load)" value="7,000" />
            <Row label="Fuel" value="− 2,400" />
            <Row label="Border charges and clearing agent" value="− 750" />
            <Row label="Driver allowance" value="− 400" />
            <Row label="Road charges, repairs, shortage" value="− 700" />
          </ul>
          <div className="mt-2 flex items-center justify-between rounded-xl bg-[#182540] px-3 py-2.5 text-white">
            <span>Trip profit</span>
            <span className="text-base font-bold tabular-nums">
              USD 2,750 <span className="text-xs font-semibold text-secondary-300">39%</span>
            </span>
          </div>
        </Screen>
      );
  }
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="size-3" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export default TmsCapabilities;
