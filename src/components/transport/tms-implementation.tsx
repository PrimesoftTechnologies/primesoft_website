"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Notify from "@/components/notify";
import { RocketIcon, RightIcon } from "@/components/icons";
import { implementationSteps } from "@/constants/transport-management";
import { odooPartnerProfileUrl } from "@/constants/solutions";

const TmsImplementation = () => {
  return (
    <section id="implementation" aria-labelledby="implementation-title" className="scroll-mt-24 bg-[#f8fafc] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5 }}
            >
              <Notify className="w-fit border-none bg-primary-50 text-primary-800">
                <RocketIcon className="size-4 text-primary-700" />
                How We Set It Up
              </Notify>
              <h2 id="implementation-title" className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                From Your Yard <span className="text-primary-600">to Go-Live</span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
                You can start with only part of the system, for example trips, fuel and invoicing, then add tracking
                and the workshop once the first part is running well.
              </p>
            </motion.div>

            <ol className="mt-12 space-y-3">
              {implementationSteps.map((step, index) => (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="group flex items-center gap-5 rounded-[20px] border border-slate-200 bg-white p-4 transition duration-300 hover:border-primary-200 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)] sm:p-5"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#182540] text-lg font-bold text-secondary-300">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-0.5 text-sm leading-6 text-slate-500">{step.description}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative self-end overflow-hidden rounded-[26px] border border-slate-200 bg-white p-7 shadow-[0_18px_50px_rgba(15,23,42,0.07)]"
          >
            <div className="absolute inset-y-0 left-0 w-1.5 bg-[#714b67]" aria-hidden="true" />
            <Image src="/images/solutions/odoo/odoo-logo.webp" alt="Odoo" width={460} height={158} className="h-7 w-auto" />
            <div className="mt-6 text-xs font-semibold tracking-wide text-slate-400 uppercase">Your implementation partner</div>
            <p className="mt-2 text-lg leading-7 font-bold text-slate-900">
              An official Odoo Silver Partner in Tanzania, with certified Odoo consultants based in Dar es Salaam.
            </p>
            <ul className="mt-6 space-y-3 border-t border-dashed border-slate-200 pt-6 text-sm text-slate-600">
              <li className="flex items-center gap-2.5">
                <Dot /> Free first consultation
              </li>
              <li className="flex items-center gap-2.5">
                <Dot /> Quote once we have seen how your trips run
              </li>
              <li className="flex items-center gap-2.5">
                <Dot /> Requires Odoo Enterprise
              </li>
            </ul>
            <div className="mt-7 flex flex-col gap-3">
              <Link href="/solutions#credentials" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition-all hover:gap-3 hover:text-primary-700">
                Meet our certified consultants
                <RightIcon className="size-4" />
              </Link>
              <a
                href={odooPartnerProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-all hover:gap-3 hover:text-slate-900"
              >
                Our profile on odoo.com
                <RightIcon className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

function Dot() {
  return <span className="size-1.5 shrink-0 rounded-full bg-secondary-500" aria-hidden="true" />;
}

export default TmsImplementation;
