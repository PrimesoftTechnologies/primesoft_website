"use client";

import { motion } from "motion/react";
import Notify from "@/components/notify";
import { journeyStages, tripDocuments } from "@/constants/transport-management";

const TmsJourney = () => {
  return (
    <section id="trip-journey" aria-labelledby="trip-journey-title" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
          >
            <Notify className="w-fit border-secondary-100 bg-secondary-50 text-secondary-700">
              <RouteDotsIcon />
              The Trip Lifecycle
            </Notify>
            <h2 id="trip-journey-title" className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Every Trip, From Order <span className="text-secondary-600">to Profit</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 text-base leading-7 text-slate-500"
          >
            <p>
              A truck loads in Dar es Salaam for Lubumbashi. By the time it is back in the yard, the trip has produced{" "}
              {tripDocuments.length} kinds of paperwork. In many transport companies these sit in different notebooks,
              spreadsheets and WhatsApp groups, so nobody can quickly say whether the trip made money.
            </p>
            <p className="font-medium text-slate-700">
              In PrimeSoft&rsquo;s system, each stage adds to the same trip record.
            </p>
          </motion.div>
        </div>

        <ol className="relative mt-16 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-y-14">
          {journeyStages.map((stage, index) => (
            <motion.li
              key={stage.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (index % 4) * 0.08 }}
              className="relative pl-14 sm:pl-0"
            >
              {/* Connector: vertical on mobile, horizontal road on larger screens */}
              {index < journeyStages.length - 1 ? (
                <span
                  aria-hidden="true"
                  className={`absolute top-11 bottom-[-1rem] left-[1.15rem] w-0.5 bg-[repeating-linear-gradient(180deg,#cbd5e1_0_6px,transparent_6px_12px)] sm:hidden`}
                />
              ) : null}
              {index % 4 !== 3 ? (
                <span
                  aria-hidden="true"
                  className={`absolute top-[1.15rem] right-[-1.5rem] left-12 hidden h-0.5 bg-[repeating-linear-gradient(90deg,#cbd5e1_0_8px,transparent_8px_14px)] ${
                    index % 2 === 0 ? "sm:block" : "lg:block"
                  }`}
                />
              ) : null}

              <div className="absolute top-0 left-0 sm:relative">
                <span
                  className={`relative z-10 flex size-10 items-center justify-center rounded-full text-sm font-bold ring-8 ring-white ${
                    index === journeyStages.length - 1
                      ? "bg-secondary-500 text-white"
                      : index === 0
                        ? "bg-primary text-white"
                        : "bg-[#182540] text-white"
                  }`}
                >
                  {index + 1}
                </span>
              </div>

              <div className="pb-6 sm:pt-5 sm:pb-0">
                <div className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">{stage.team}</div>
                <h3 className="mt-1 text-lg font-bold text-slate-900">{stage.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{stage.description}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Recorded on the trip">
                  {stage.records.map((record) => (
                    <li key={record} className="rounded-md bg-primary-50 px-2 py-0.5 text-[11px] font-semibold text-primary-700">
                      {record}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

function RouteDotsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <circle cx="5" cy="12" r="2" />
      <circle cx="19" cy="12" r="2" />
      <path d="M7 12h2M11 12h2M15 12h2" />
    </svg>
  );
}

export default TmsJourney;
