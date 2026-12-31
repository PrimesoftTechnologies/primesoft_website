"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import Notify from "@/components/notify";
import { industries } from "@/constants/solutions";

const IndustrySolutionsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = industries[activeIndex];

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (event.key in keys) {
      next = (activeIndex + keys[event.key] + industries.length) % industries.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = industries.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="industries" className="scroll-mt-24 bg-[#f8fafc] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="flex justify-center">
            <Notify className="w-fit border-secondary-100 bg-secondary-50 text-secondary-700">
              <IndustryIcon />
              Industry Solutions
            </Notify>
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Built Around <span className="text-secondary-600">How Your Industry Works</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500">
            Every sector has its own rhythm. Choose yours to see where Odoo
            fits and which organisations we already work with.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-8">
          <div
            role="tablist"
            aria-label="Industries"
            onKeyDown={handleKeyDown}
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {industries.map((industry, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={industry.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`industry-tab-${industry.id}`}
                  aria-selected={selected}
                  aria-controls={`industry-panel-${industry.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={`group flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 lg:px-5 lg:py-4 ${
                    selected
                      ? "border-primary-200 bg-white text-primary-700 shadow-[0_10px_30px_rgba(15,23,42,0.08)]"
                      : "border-transparent text-slate-500 hover:bg-white hover:text-slate-900"
                  }`}
                >
                  <span
                    className={`hidden size-2 rounded-full transition lg:block ${
                      selected ? "bg-secondary-500" : "bg-slate-300 group-hover:bg-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap lg:whitespace-normal">{industry.name}</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[34rem] lg:min-h-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                role="tabpanel"
                id={`industry-panel-${active.id}`}
                aria-labelledby={`industry-tab-${active.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="grid overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.07)] md:grid-cols-[1fr_1.1fr]"
              >
                <div className="relative min-h-56 md:min-h-full">
                  {active.image ? (
                    <Image
                      src={active.image}
                      alt={active.imageAlt ?? ""}
                      fill
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover"
                    />
                  ) : (
                    <LogoPanel industry={active} />
                  )}
                </div>

                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <h3 className="text-2xl font-bold text-slate-900">{active.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
                    {active.summary}
                  </p>

                  <div className="mt-7 text-xs font-semibold tracking-wide text-slate-400 uppercase">
                    Where Odoo fits
                  </div>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                    {active.capabilities.map((capability) => (
                      <li key={capability} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="mt-0.5 text-primary-500">
                          <ArrowIcon />
                        </span>
                        {capability}
                      </li>
                    ))}
                  </ul>

                  {active.link ? (
                    <Link
                      href={active.link.href}
                      className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all duration-200 hover:gap-3 hover:bg-primary-700"
                    >
                      {active.link.label}
                      <ArrowIcon />
                    </Link>
                  ) : null}

                  <div className="mt-auto pt-8">
                    <div className="border-t border-slate-100 pt-6 text-xs font-semibold tracking-wide text-slate-400 uppercase">
                      Clients in this sector
                    </div>
                    <ul className="mt-4 flex flex-wrap items-center gap-3">
                      {active.clients.map((client) => (
                        <li
                          key={client.name}
                          className="flex h-16 w-32 items-center justify-center rounded-xl border border-slate-100 bg-white px-3"
                        >
                          <Image
                            src={client.src}
                            alt={client.name}
                            title={client.name}
                            width={client.width}
                            height={client.height}
                            className="h-auto max-h-12 w-auto max-w-full"
                          />
                        </li>
                      ))}
                    </ul>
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

function LogoPanel({ industry }: { industry: (typeof industries)[number] }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#182540_0%,#1c2943_100%)] p-8">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[48px_40px]" />
      <div className="absolute left-1/2 top-1/2 size-64 -translate-1/2 rounded-full bg-secondary-500/20 blur-3xl" />
      <div className="relative grid justify-items-center gap-5 text-center">
        {industry.clients.map((client) => (
          <div key={client.name} className="rounded-2xl bg-white px-8 py-6 shadow-2xl">
            <Image
              src={client.src}
              alt=""
              width={client.width}
              height={client.height}
              className="h-14 w-auto object-contain"
            />
          </div>
        ))}
        {industry.visualCaption ? (
          <div className="text-sm text-slate-300">{industry.visualCaption}</div>
        ) : null}
      </div>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function IndustryIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <path d="M3 21h18" />
      <path d="M5 21V10l5 3V10l5 3V6h4v15" />
    </svg>
  );
}

export default IndustrySolutionsSection;
