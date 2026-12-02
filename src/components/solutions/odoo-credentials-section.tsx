"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Notify from "@/components/notify";
import { CapIcon, RightIcon } from "@/components/icons";
import { certifiedConsultants, odooPartnerProfileUrl } from "@/constants/solutions";

const partnershipFacts = [
  "Silver tier in the Official Odoo Partner Program",
  "Partnership certificate issued 20 May 2026",
  "Listed in Odoo’s public partner directory",
] as const;

const OdooCredentialsSection = () => {
  return (
    <section id="credentials" className="scroll-mt-24 overflow-hidden bg-[#f8fafc] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:order-2"
          >
            <Notify className="w-fit border-secondary-100 bg-secondary-50 text-secondary-700">
              <ShieldIcon />
              Partnership & Certification
            </Notify>
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Recognised by Odoo.{" "}
              <span className="text-secondary-600">Certified on Odoo 19.</span>
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-500 sm:text-lg">
              Odoo S.A. has recognised PrimeSoft Technologies as an official
              Silver Partner. Our consultants hold current Odoo 19 functional
              certifications, so your implementation is guided by people
              tested on the latest release.
            </p>

            <ul className="mt-8 space-y-3">
              {partnershipFacts.map((fact) => (
                <li key={fact} className="flex items-center gap-3 text-sm text-slate-700 sm:text-base">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckIcon />
                  </span>
                  {fact}
                </li>
              ))}
            </ul>

            <a
              href={odooPartnerProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 transition-all hover:gap-3 hover:text-primary-700"
            >
              View our profile on odoo.com
              <RightIcon className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, y: 28, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto w-full max-w-xl lg:order-1"
          >
            <div className="absolute -inset-5 rounded-[40px] bg-linear-to-br from-primary-100 via-transparent to-secondary-100 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-[26px] border border-slate-200 bg-white p-3 shadow-[0_28px_70px_rgba(15,23,42,0.14)]">
              <Image
                src="/images/solutions/odoo/silver-partner-certificate.webp"
                alt="Odoo certificate of partnership certifying Primesoft Technologies Limited as a Silver Partner in the Official Odoo Partner Program"
                width={960}
                height={638}
                sizes="(max-width: 640px) 100vw, 576px"
                className="h-auto w-full rounded-[18px]"
              />
            </div>
            <figcaption className="sr-only">Odoo Silver Partner certificate, issued 20 May 2026</figcaption>
          </motion.figure>
        </div>

        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <h3 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Odoo-Certified Professionals
              </h3>
              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Certified by Odoo S.A. on the Odoo 19 functional certification.
              </p>
            </div>
          </motion.div>

          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {certifiedConsultants.map((consultant, index) => (
              <motion.li
                key={consultant.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="relative overflow-hidden rounded-[22px] border border-slate-200 bg-white p-6 shadow-[0_6px_18px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)]"
              >
                <div className="absolute inset-y-0 left-0 w-1.5 bg-[#714b67]" aria-hidden="true" />
                <div className="flex items-start justify-between gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#714b67]/10 text-[#714b67]">
                    <CapIcon className="size-5" />
                  </div>
                  <Image
                    src="/images/solutions/odoo/odoo-logo.webp"
                    alt="Odoo"
                    width={460}
                    height={158}
                    className="h-5 w-auto opacity-90"
                  />
                </div>
                <div className="mt-6 text-lg font-bold text-slate-900">{consultant.name}</div>
                <div className="mt-1 text-sm font-medium text-slate-600">
                  Odoo 19 Functional Certification
                </div>
                <div className="mt-5 border-t border-dashed border-slate-200 pt-4 text-xs text-slate-400">
                  Certified {consultant.certifiedOn}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export default OdooCredentialsSection;
