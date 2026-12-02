"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Notify from "@/components/notify";
import { LayersIcon } from "@/components/icons";
import {
  deliveryServices,
  odooCapabilities,
  platformBenefits,
} from "@/constants/solutions";

const OdooPlatformSection = () => {
  return (
    <section id="odoo-erp" className="scroll-mt-24 overflow-hidden bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <Notify className="w-fit border-none bg-primary-50 text-primary-800">
            <LayersIcon className="size-4 text-primary-700" />
            Odoo ERP Solutions
          </Notify>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            All Your Business on{" "}
            <span className="text-primary-600">One Platform</span>
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-500 sm:text-lg">
            Many growing companies run on a patchwork of spreadsheets,
            standalone accounting software and message threads. Odoo replaces
            that patchwork with integrated apps that share one database, so a
            sale, a stock movement and an invoice become one connected record
            that every team can see.
          </p>

          <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {platformBenefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-4">
                <span className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary-50 text-secondary-600">
                  <CheckIcon />
                </span>
                <div>
                  <dt className="font-bold text-slate-900">{benefit.title}</dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-500">
                    {benefit.description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 border-t border-slate-100 pt-8">
            <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
              What we deliver
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {deliveryServices.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-slate-200 px-3.5 py-1.5 text-sm text-slate-600"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[40px] bg-linear-to-br from-primary-100/70 via-transparent to-secondary-100/70 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.1)]">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-6 py-4">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/solutions/odoo/odoo-logo.webp"
                  alt="Odoo"
                  width={460}
                  height={158}
                  className="h-6 w-auto"
                />
                <span className="text-sm font-semibold text-slate-500">Connected apps</span>
              </div>
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-slate-200" />
                <span className="size-2.5 rounded-full bg-slate-200" />
                <span className="size-2.5 rounded-full bg-slate-200" />
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {odooCapabilities.map((group, index) => (
                <motion.div
                  key={group.domain}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.08 }}
                  className="grid gap-3 px-6 py-5 sm:grid-cols-[9.5rem_1fr] sm:items-center"
                >
                  <div className="text-sm font-bold text-slate-900">{group.domain}</div>
                  <ul className="flex flex-wrap gap-2">
                    {group.apps.map((app) => (
                      <li
                        key={app}
                        className="rounded-lg bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700"
                      >
                        {app}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-3 bg-[#182540] px-6 py-4 text-sm text-slate-200">
              <DatabaseIcon />
              Every app shares one database, giving you real-time reporting across the business.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0 text-secondary-300" aria-hidden="true">
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13" />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </svg>
  );
}

export default OdooPlatformSection;
