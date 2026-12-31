"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import Background from "@/components/background";
import Notify from "@/components/notify";
import { RightIcon } from "@/components/icons";
import { solutionsStats } from "@/constants/solutions";

const SolutionsHero = () => {
  return (
    <Background>
      <div className="relative mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center lg:justify-start"
            >
              <Notify className="w-fit border-primary-900 bg-primary-500/20">
                <span className="size-2 animate-pulse rounded-full bg-secondary-400" />
                <div className="text-sm">Official Odoo Silver Partner · Tanzania</div>
              </Notify>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
            >
              Odoo ERP Solutions,{" "}
              <span className="bg-linear-to-r from-secondary to-secondary-500 bg-clip-text text-transparent">
                Proven Across Industries
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg lg:mx-0"
            >
              PrimeSoft Technologies was among the first companies in Tanzania
              to implement Odoo. Today we help logistics, mining,
              manufacturing, energy, hospitality and retail businesses run
              their entire operation on one connected platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
            >
              <Link
                href="/contact"
                className="flex w-fit items-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-semibold shadow-lg shadow-primary-500/25 transition-all duration-200 hover:gap-4 hover:bg-primary-700"
              >
                Request an Odoo Demo
                <RightIcon />
              </Link>
              <a
                href="#clients"
                className="flex w-fit items-center gap-2 rounded-xl border border-neutral-600 px-6 py-4 text-base transition hover:border-secondary-400"
              >
                Explore Our Clients
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-8 flex justify-center lg:justify-start"
            >
              <Link
                href="/solutions/transport-management-system"
                className="group inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 py-2 pr-4 pl-2 text-left text-sm backdrop-blur-sm transition hover:border-secondary-400/60"
              >
                <span className="rounded-xl bg-secondary-500/20 px-2.5 py-1 text-xs font-bold text-secondary-300">Featured</span>
                <span className="text-slate-200">Odoo Transport Management System for logistics</span>
                <RightIcon className="size-4 shrink-0 text-secondary-300 transition-transform group-hover:translate-x-1" />
              </Link>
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
              <div className="relative aspect-[3/2] overflow-hidden rounded-[22px]">
                <Image
                  src="/images/solutions/photos/primesoft-team.webp"
                  alt="The PrimeSoft Technologies team at the Dar es Salaam office"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -bottom-6 left-3 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-[0_18px_45px_rgba(15,23,42,0.25)] sm:-left-6"
            >
              <Image
                src="/images/solutions/odoo/odoo-logo.webp"
                alt="Odoo"
                width={460}
                height={158}
                className="h-6 w-auto"
              />
              <div className="border-l border-slate-200 pl-3">
                <div className="text-xs font-medium text-slate-500">Official Partner</div>
                <div className="text-sm font-bold">Silver Tier</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="absolute -top-5 right-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#182540]/90 px-4 py-3 shadow-2xl backdrop-blur-md sm:flex sm:-right-5"
            >
              <div className="flex size-9 items-center justify-center rounded-xl bg-secondary-500/20 text-secondary-300">
                <BadgeIcon />
              </div>
              <div>
                <div className="text-xs text-slate-400">Odoo 19 Functional</div>
                <div className="text-sm font-bold">Certified Consultants</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid grid-cols-2 overflow-hidden rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-sm lg:grid-cols-4"
        >
          {solutionsStats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse px-5 py-6 text-center sm:px-6 ${index % 2 === 1 ? "border-l border-white/10" : ""} ${index >= 2 ? "border-t border-white/10 lg:border-t-0" : ""} ${index === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="mt-1 text-xs text-slate-300 sm:text-sm">{stat.label}</dt>
              <dd className="text-3xl font-bold text-secondary-300 sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </Background>
  );
};

function BadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <circle cx="12" cy="9" r="6" />
      <path d="m9 14.5-1.5 7L12 19l4.5 2.5-1.5-7" />
      <path d="m9.5 9 1.8 1.8L14.8 7.5" />
    </svg>
  );
}

export default SolutionsHero;
