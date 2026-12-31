"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Notify from "@/components/notify";
import { fleetComparison, integrations } from "@/constants/transport-management";

const TmsPlatform = () => {
  return (
    <section
      id="odoo-fleet-comparison"
      aria-labelledby="platform-title"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#182540_0%,#1c2943_42%,#1a2740_100%)] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_100%,rgba(255,115,0,0.12),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(64,124,255,0.1),transparent_24%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[78px_64px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <Notify className="w-fit border-primary-900 bg-primary-500/20">
              <Image src="/images/solutions/odoo/odoo-logo.webp" alt="" width={460} height={158} className="h-3.5 w-auto brightness-0 invert" />
              <span className="text-sm">Beyond the Standard Fleet App</span>
            </Notify>
            <h2 id="platform-title" className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              More Than{" "}
              <span className="bg-linear-to-r from-secondary to-secondary-500 bg-clip-text text-transparent">Odoo Fleet</span>
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-300 sm:text-lg">
              Odoo&rsquo;s Fleet app is a good register of vehicles, their contracts and their service costs. It does
              not manage trips, border crossings, fuel orders or delivered quantities. We kept Fleet as the vehicle
              register and built the transport work around it.
            </p>

            <div className="mt-10 overflow-hidden rounded-[22px] border border-white/10 bg-white/5 backdrop-blur-sm">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">Standard Odoo Fleet compared with the PrimeSoft Transport Management System</caption>
                <thead>
                  <tr className="border-b border-white/10 text-xs tracking-wide text-slate-400 uppercase">
                    <th scope="col" className="px-5 py-4 font-semibold">Capability</th>
                    <th scope="col" className="w-24 px-3 py-4 text-center font-semibold">Odoo Fleet</th>
                    <th scope="col" className="w-28 px-3 py-4 text-center font-semibold text-secondary-300">PrimeSoft TMS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {fleetComparison.map((row) => (
                    <tr key={row.feature}>
                      <th scope="row" className="px-5 py-3.5 font-medium text-slate-100">{row.feature}</th>
                      <td className="px-3 py-3.5 text-center"><Mark yes={row.fleet} /></td>
                      <td className="px-3 py-3.5 text-center"><Mark yes={row.tms} highlight /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <h3 className="text-xl font-bold sm:text-2xl">Connected to the Odoo apps you already use</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
              A fuel receipt or a spare part is entered once, and the accounts team works from that same entry.
            </p>

            <div className="relative mt-8">
              <div className="pointer-events-none absolute top-1/2 left-1/2 hidden size-[17rem] -translate-1/2 rounded-full border border-dashed border-white/15 sm:block" aria-hidden="true" />
              <AppGrid items={integrations.slice(0, 3)} delay={0.15} />
              <div className="relative my-4 flex justify-center sm:my-10">
                <div className="flex flex-col items-center rounded-[22px] border border-secondary-400/40 bg-[#26304a] px-7 py-4 text-center shadow-[0_0_60px_rgba(246,117,10,0.25)]">
                  <span className="text-[11px] font-semibold tracking-wide text-secondary-300 uppercase">At the centre</span>
                  <span className="mt-0.5 text-lg font-bold">The trip record</span>
                </div>
              </div>
              <AppGrid items={integrations.slice(3, 6)} delay={0.35} />
            </div>

            <p className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-white/20 px-4 py-3 text-sm leading-6 text-slate-300">
              <span className="mt-0.5 rounded-md bg-secondary-500/20 px-2 py-0.5 text-xs font-bold text-secondary-300">Enterprise</span>
              <span>
                Fuel and expense approvals use the <span className="font-semibold text-white">Approvals</span> app
                that comes with Odoo Enterprise, so the system needs the Enterprise edition.
              </span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

function AppGrid({ items, delay }: { items: readonly { app: string; role: string }[]; delay: number }) {
  return (
    <ul className="relative grid gap-3 sm:grid-cols-3">
      {items.map((item, index) => (
        <motion.li
          key={item.app}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.35, delay: delay + index * 0.06 }}
          className="rounded-2xl border border-white/10 bg-[#202b45] px-4 py-3"
        >
          <div className="text-sm font-bold">{item.app}</div>
          <div className="mt-0.5 text-xs leading-5 text-slate-300">{item.role}</div>
        </motion.li>
      ))}
    </ul>
  );
}

function Mark({ yes, highlight = false }: { yes: boolean; highlight?: boolean }) {
  return yes ? (
    <span className={`inline-flex size-6 items-center justify-center rounded-full ${highlight ? "bg-secondary-500 text-white" : "bg-white/15 text-white"}`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
      <span className="sr-only">Yes</span>
    </span>
  ) : (
    <span className="inline-flex size-6 items-center justify-center rounded-full text-slate-500">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="size-3.5" aria-hidden="true">
        <path d="M6 12h12" />
      </svg>
      <span className="sr-only">No</span>
    </span>
  );
}

export default TmsPlatform;
