"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Notify from "@/components/notify";
import PhotoCredit from "@/components/photo-credit";
import { RightIcon } from "@/components/icons";
import { blogPosts } from "@/constants/blog";
import { logisticsPhotos } from "@/constants/logistics-photos";
import { TMS_PATH, TMS_SERVICE } from "@/constants/transport-management";
import { contactHref } from "@/lib/site";

const photo = logisticsPhotos.tankerConvoy;

const highlights = [
  { label: "Orders & truck nomination", detail: "Rates per litre, ton, km or trip" },
  { label: "Pre-dispatch checks", detail: "Expired documents block dispatch" },
  { label: "Fuel control in litres", detail: "Allowances, stops and receipt checks" },
  { label: "GPS & border tracking", detail: "Time at every stage of the trip" },
  { label: "Workshop & tyres", detail: "Job cards, parts and cost per km" },
  { label: "Profit per trip", detail: "In US dollars, at each day's rate" },
] as const;

const route = [
  { place: "Dar es Salaam", note: "Loading" },
  { place: "Tunduma", note: "Border" },
  { place: "Lubumbashi", note: "Delivery" },
] as const;

const guides = blogPosts.filter((post) => post.category.slug === "logistics-transport");

const LogisticsShowcaseSection = () => {
  return (
    <section id="transport-logistics" aria-labelledby="transport-logistics-title" className="scroll-mt-24 bg-white px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:pt-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] bg-[#182540] text-white shadow-[0_28px_70px_rgba(15,23,42,0.18)]"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[78px_64px]" />
            <div className="absolute -bottom-32 -left-24 size-96 rounded-full bg-secondary-500/15 blur-3xl" />
          </div>

          <div className="relative grid lg:grid-cols-[1fr_1.05fr]">
            <div className="p-7 sm:p-10 lg:p-14">
              <Notify className="w-fit border-secondary-400/30 bg-secondary-500/15 text-secondary-200">
                <TruckIcon />
                <span className="text-sm">Featured Solution · Transport & Logistics</span>
              </Notify>
              <h2 id="transport-logistics-title" className="mt-6 text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]">
                Run Every Trip, Truck and Litre{" "}
                <span className="bg-linear-to-r from-secondary to-secondary-500 bg-clip-text text-transparent">on Odoo</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Our transport management system for Odoo keeps orders, trucks, fuel, borders, workshop and invoices
                on one trip record, built in Dar es Salaam for Tanzanian and cross-border transporters.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={TMS_PATH}
                  className="flex w-fit items-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-semibold shadow-lg shadow-primary-500/25 transition-all duration-200 hover:gap-4 hover:bg-primary-700"
                >
                  Explore the Transport System
                  <RightIcon />
                </Link>
                <Link
                  href={contactHref(TMS_SERVICE)}
                  className="flex w-fit items-center gap-2 rounded-xl border border-neutral-600 px-6 py-4 text-base transition hover:border-secondary-400"
                >
                  Book a Free Demo
                </Link>
              </div>
            </div>

            <div className="relative min-h-[22rem] lg:min-h-full">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,#182540_0%,rgba(24,37,64,0.35)_35%,rgba(24,37,64,0)_70%)] max-lg:bg-[linear-gradient(180deg,#182540_0%,rgba(24,37,64,0.2)_40%,rgba(24,37,64,0.6)_100%)]" />

              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-[#182540]/80 p-4 backdrop-blur-md sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-80">
                <div className="flex items-center justify-between text-[11px] font-semibold tracking-wide text-slate-400 uppercase">
                  <span>Trip in progress</span>
                  <span className="flex items-center gap-1.5 text-secondary-300">
                    <span className="size-1.5 animate-pulse rounded-full bg-secondary-400" aria-hidden="true" />
                    Tracked
                  </span>
                </div>
                <ol className="relative mt-4 flex justify-between">
                  <span className="absolute top-[5px] right-6 left-6 h-0.5 bg-[linear-gradient(90deg,#fdb348_0_50%,rgba(255,255,255,0.2)_50%)]" aria-hidden="true" />
                  {route.map((stop, index) => (
                    <li key={stop.place} className="relative flex flex-col items-center text-center">
                      <span className={`size-3 rounded-full ring-4 ring-[#182540] ${index <= 1 ? "bg-secondary-400" : "bg-white/30"}`} aria-hidden="true" />
                      <span className="mt-2 text-xs font-bold">{stop.place}</span>
                      <span className="text-[10px] text-slate-400">{stop.note}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <ul className="relative grid grid-cols-1 gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-6">
            {highlights.map((item) => (
              <li key={item.label} className="bg-[#182540] px-6 py-5">
                <div className="text-sm font-bold text-white">{item.label}</div>
                <div className="mt-1 text-xs leading-5 text-slate-400">{item.detail}</div>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="mt-6 flex flex-col gap-4 rounded-[22px] border border-slate-200 bg-[#f8fafc] px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">Guides for transporters</div>
          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {guides.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-primary-700">
                  {post.title}
                  <RightIcon className="size-4 shrink-0 text-primary-500 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 text-right text-slate-400">
          <PhotoCredit credit={photo.credit} />
        </p>
      </div>
    </section>
  );
};

function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4 text-secondary-300" aria-hidden="true">
      <path d="M2 6.5h11v9H2z" />
      <path d="M13 9.5h4l3.5 3.5v2.5H13" />
      <circle cx="6" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </svg>
  );
}

export default LogisticsShowcaseSection;
