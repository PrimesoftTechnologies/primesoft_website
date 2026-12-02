"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Notify from "@/components/notify";
import { GlobeIcon } from "@/components/icons";
import { otherClients } from "@/constants/solutions";

const ClientLogoWall = () => {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="flex justify-center">
            <Notify className="w-fit border-none bg-primary-50 text-primary-800">
              <GlobeIcon className="size-4 text-primary-700" />
              Trusted by Businesses
            </Notify>
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Trusted by Organisations <span className="text-primary-600">Across Tanzania</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500">
            Beyond our featured partners, PrimeSoft supports organisations in
            banking, pensions, energy, construction, healthcare, hospitality
            and retail.
          </p>
        </motion.div>

        <ul className="mt-14 flex flex-wrap justify-center gap-3 sm:gap-4">
          {otherClients.map((client, index) => (
            <motion.li
              key={client.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
              className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.667rem)] md:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.834rem)]"
            >
              <figure className="group flex h-full flex-col items-center rounded-[22px] border border-slate-200 bg-white px-4 pt-5 pb-4 transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)]">
                <div className="flex h-20 w-full items-center justify-center">
                  <Image
                    src={client.src}
                    alt={`${client.name} logo`}
                    width={client.width}
                    height={client.height}
                    className="h-auto max-h-[4.5rem] w-auto max-w-full"
                  />
                </div>
                <figcaption className="mt-3 text-center text-xs leading-4 text-slate-500 transition group-hover:text-slate-700">
                  {client.name}
                </figcaption>
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ClientLogoWall;
