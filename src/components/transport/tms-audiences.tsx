"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Notify from "@/components/notify";
import PhotoCredit from "@/components/photo-credit";
import { UserGroupIcon } from "@/components/icons";
import { audiences } from "@/constants/transport-management";

const TmsAudiences = () => {
  return (
    <section id="who-it-is-for" aria-labelledby="audiences-title" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="grid gap-6 lg:grid-cols-2 lg:items-end"
        >
          <div>
            <Notify className="w-fit border-secondary-100 bg-secondary-50 text-secondary-700">
              <UserGroupIcon className="size-4" />
              Who It Is For
            </Notify>
            <h2 id="audiences-title" className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Made for the Way <span className="text-secondary-600">Your Fleet Earns</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-500 lg:justify-self-end">
            Fuel, general cargo and mixed fleets each measure a trip differently. The system is set up around the
            cargo you carry and the trucks you run.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {audiences.map((audience, index) => (
            <motion.article
              key={audience.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-[26px] border border-slate-200 text-white"
            >
              <Image
                src={audience.photo.src}
                alt={audience.photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 410px"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,43,0.05)_0%,rgba(15,23,43,0.55)_40%,rgba(15,23,43,0.95)_100%)]" />
              <div className="relative p-6 sm:p-7">
                <div className="text-xs font-semibold tracking-wide text-secondary-300 uppercase">0{index + 1}</div>
                <h3 className="mt-2 text-xl font-bold sm:text-2xl">{audience.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-200">{audience.description}</p>
                <ul className="mt-5 space-y-2 border-t border-white/15 pt-5">
                  {audience.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-white">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-secondary-400" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 text-slate-400">
                  <PhotoCredit credit={audience.photo.credit} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TmsAudiences;
