"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Notify from "@/components/notify";
import { UserGroupIcon } from "@/components/icons";
import { featuredClients, type FeaturedClient } from "@/constants/solutions";

const FeaturedClientsSection = () => {
  return (
    <section
      id="clients"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#182540_0%,#1c2943_42%,#1a2740_100%)] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_105%,rgba(255,115,0,0.12),transparent_30%),radial-gradient(circle_at_82%_10%,rgba(64,124,255,0.1),transparent_24%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[78px_64px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="grid gap-6 lg:grid-cols-2 lg:items-end"
        >
          <div>
            <Notify className="w-fit border-primary-900 bg-primary-500/20">
              <UserGroupIcon className="size-4 text-secondary-400" />
              <div className="text-sm">Featured Client Portfolio</div>
            </Notify>
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              The Businesses{" "}
              <span className="bg-linear-to-r from-secondary to-secondary-500 bg-clip-text text-transparent">
                We Power
              </span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-slate-300 lg:justify-self-end">
            From mineral exploration to home retail, these organisations trust
            PrimeSoft as their Odoo partner. Different industries, the same
            need: one dependable system behind the business.
          </p>
        </motion.div>

        <div className="mt-14 grid auto-rows-[minmax(18rem,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featuredClients.map((client, index) => (
            <motion.article
              key={client.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
              className={`group relative overflow-hidden rounded-[26px] border border-white/10 ${client.layout}`}
            >
              {client.divisions ? (
                <GroupTile client={client} />
              ) : client.image ? (
                <PhotoTile client={client} />
              ) : (
                <BrandTile client={client} />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

function LogoPlate({ client, className = "" }: { client: FeaturedClient; className?: string }) {
  return (
    <div className={`flex h-16 w-fit items-center rounded-xl bg-white px-3 shadow-sm ${className}`}>
      <Image
        src={client.logo.src}
        alt={`${client.name} logo`}
        width={client.logo.width}
        height={client.logo.height}
        className="h-auto max-h-12 w-auto max-w-36"
      />
    </div>
  );
}

function SectorTag({ children }: { children: string }) {
  return (
    <div className="text-xs font-semibold tracking-wide text-secondary-300 uppercase">
      {children}
    </div>
  );
}

function Highlights({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function PhotoTile({ client }: { client: FeaturedClient }) {
  return (
    <div className="relative flex h-full min-h-[22rem] flex-col justify-between p-6">
      <Image
        src={client.image!}
        alt={client.imageAlt ?? ""}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 640px"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,43,0.15)_0%,rgba(15,23,43,0.55)_45%,rgba(15,23,43,0.94)_100%)]" />

      <LogoPlate client={client} className="relative" />

      <div className="relative mt-16">
        <SectorTag>{client.sector}</SectorTag>
        <h3 className="mt-2 text-xl font-bold sm:text-2xl">{client.name}</h3>
        <p className="mt-2 max-w-lg text-sm leading-6 text-slate-200">{client.description}</p>
        <Highlights items={client.highlights} />
      </div>
    </div>
  );
}

function GroupTile({ client }: { client: FeaturedClient }) {
  return (
    <div className="flex h-full flex-col bg-white text-slate-900">
      <div className="relative h-44 shrink-0 overflow-hidden sm:h-52 lg:h-64">
        <Image
          src={client.image!}
          alt={client.imageAlt ?? ""}
          fill
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <Image
            src={client.logo.src}
            alt={`${client.name} logo`}
            width={client.logo.width}
            height={client.logo.height}
            className="h-16 w-auto"
          />
          <div>
            <div className="text-xs font-semibold tracking-wide text-secondary-600 uppercase">
              {client.sector}
            </div>
            <h3 className="mt-1 text-2xl font-bold">{client.name}</h3>
          </div>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
          {client.description}
        </p>
        {client.highlights ? (
          <div className="mt-5">
            <div className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
              {client.highlightsLabel}
            </div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {client.highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-secondary-50 px-3 py-1 text-xs font-semibold text-secondary-700"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <ul className="mt-auto grid grid-cols-2 gap-3 pt-6 sm:grid-cols-4">
          {client.divisions!.map((division) => (
            <li
              key={division.name}
              className="flex h-20 items-center justify-center rounded-2xl border border-slate-100 bg-slate-50 p-3"
            >
              <Image
                src={division.src}
                alt={division.name}
                width={division.width}
                height={division.height}
                className="h-auto max-h-14 w-auto max-w-full"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function BrandTile({ client }: { client: FeaturedClient }) {
  return (
    <div className="flex h-full flex-col bg-white p-6 text-slate-900">
      <Image
        src={client.logo.src}
        alt={`${client.name} logo`}
        width={client.logo.width}
        height={client.logo.height}
        className="h-11 w-auto self-start object-contain"
      />
      <div className="mt-6 text-xs font-semibold tracking-wide text-secondary-600 uppercase">
        {client.sector}
      </div>
      <h3 className="mt-1 text-xl font-bold">{client.name}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">{client.description}</p>
      {client.brands ? (
        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {client.brands.map((brand) => (
            <li
              key={brand}
              className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700"
            >
              {brand}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export default FeaturedClientsSection;
