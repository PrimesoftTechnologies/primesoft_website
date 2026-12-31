"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Background from "@/components/background";
import Breadcrumbs from "@/components/breadcrumbs";
import Notify from "@/components/notify";
import PhotoCredit from "@/components/photo-credit";
import { RightIcon } from "@/components/icons";
import { logisticsPhotos } from "@/constants/logistics-photos";
import { heroFacts, TMS_SERVICE, tripDocuments } from "@/constants/transport-management";
import { contact, contactHref } from "@/lib/site";

const photo = logisticsPhotos.tankerConvoy;

const TmsHero = () => {
  return (
    <Background className="pb-16 lg:pb-20">
      <div className="relative mx-auto max-w-7xl px-4 pt-32 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Solutions", href: "/solutions" },
            { label: "Transport Management System" },
          ]}
        />

        <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center lg:justify-start"
            >
              <Notify className="w-fit border-primary-900 bg-primary-500/20">
                <TruckIcon />
                <span className="text-sm">Odoo Transport Management · Built in Dar es Salaam</span>
              </Notify>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl leading-tight font-bold sm:text-5xl lg:text-[3.4rem]"
            >
              Odoo Transport Management System{" "}
              <span className="bg-linear-to-r from-secondary to-secondary-500 bg-clip-text text-transparent">
                for Logistics Companies in Tanzania
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg lg:mx-0"
            >
              PrimeSoft Technologies has built a transport management system on Odoo that keeps every trip on one
              record. Operations, fuel, workshop and accounts work from the same trip, and the customer is invoiced
              from the quantity that was actually loaded or delivered.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Link
                href={contactHref(TMS_SERVICE)}
                className="flex w-fit items-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-semibold shadow-lg shadow-primary-500/25 transition-all duration-200 hover:gap-4 hover:bg-primary-700"
              >
                Book a Free Demo
                <RightIcon />
              </Link>
              <a
                href={contact.phoneHref}
                className="flex w-fit items-center gap-2 rounded-xl border border-neutral-600 px-6 py-4 text-base transition hover:border-secondary-400"
              >
                Call {contact.phoneDisplay}
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl lg:max-w-none"
          >
            <div className="absolute -inset-6 rounded-[40px] bg-secondary-500/10 blur-3xl" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur-sm">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] sm:aspect-[3/2]">
                <Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-[#182540]/70 via-transparent to-transparent" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="relative mx-3 -mt-24 rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-[0_18px_45px_rgba(15,23,42,0.3)] sm:absolute sm:right-0 sm:-bottom-10 sm:mx-0 sm:mt-0 sm:w-72 lg:-right-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Trip record</div>
                  <div className="text-sm font-bold">Dar es Salaam → Lubumbashi</div>
                </div>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">One record</span>
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-dashed border-slate-200 pt-3">
                {tripDocuments.map((doc, index) => (
                  <motion.li
                    key={doc}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.8 + index * 0.08 }}
                    className="flex items-center gap-1.5 text-xs text-slate-600"
                  >
                    <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                      <CheckIcon />
                    </span>
                    {doc}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="absolute -top-5 left-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#182540]/90 px-4 py-3 shadow-2xl backdrop-blur-md sm:flex sm:-left-5"
            >
              <div className="flex size-9 items-center justify-center rounded-xl bg-secondary-500/20 text-secondary-300">
                <RouteIcon />
              </div>
              <div>
                <div className="text-xs text-slate-400">Tanzania and cross-border</div>
                <div className="text-sm font-bold">Zambia · DRC · Rwanda</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 overflow-hidden rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-sm sm:mt-24 lg:grid-cols-4"
        >
          {heroFacts.map((fact, index) => (
            <div
              key={fact.label}
              className={`flex flex-col-reverse px-5 py-6 text-center sm:px-6 ${index % 2 === 1 ? "border-l border-white/10" : ""} ${index >= 2 ? "border-t border-white/10 lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="mt-1 text-xs text-slate-300 sm:text-sm">{fact.label}</dt>
              <dd className="text-2xl font-bold text-secondary-300 sm:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </motion.dl>

        <p className="mt-4 text-right text-slate-500">
          <PhotoCredit credit={photo.credit} />
        </p>
      </div>
    </Background>
  );
};

export function TruckIcon({ className = "size-4 text-secondary-400" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2 6.5h11v9H2z" />
      <path d="M13 9.5h4l3.5 3.5v2.5H13" />
      <circle cx="6" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>
  );
}

function RouteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="5" r="2" />
      <path d="M8 19h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="size-2.5" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

export default TmsHero;
