"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "motion/react";
import { RightIcon } from "@/components/icons";

const whatsappMessage = "Hello PrimeSoft, I'd like to discuss Odoo ERP for my business.";

export type CtaAction = {
  title: string;
  description: string;
  href: string;
  external: boolean;
  icon: ReactNode;
};

const defaultActions: readonly CtaAction[] = [
  {
    title: "Request an Odoo demo",
    description: "A guided walkthrough of the apps that matter to your operations.",
    href: "/contact",
    external: false,
    icon: <MonitorIcon />,
  },
  {
    title: "Discuss your requirements",
    description: "Chat with our team on WhatsApp about your processes and goals.",
    href: `https://wa.me/255746805383?text=${encodeURIComponent(whatsappMessage)}`,
    external: true,
    icon: <ChatIcon />,
  },
  {
    title: "Speak to an ERP specialist",
    description: "+255 746 805 383",
    href: "tel:+255746805383",
    external: false,
    icon: <PhoneIcon />,
  },
  {
    title: "Plan your implementation",
    description: "info@primesoft.co.tz",
    href: "mailto:info@primesoft.co.tz?subject=Odoo%20implementation%20enquiry",
    external: false,
    icon: <MailIcon />,
  },
] as const;

type SolutionsCtaSectionProps = {
  title?: string;
  highlight?: string;
  description?: string;
  actions?: readonly CtaAction[];
  id?: string;
};

const SolutionsCtaSection = ({
  title = "Ready to See Odoo",
  highlight = "Working for Your Business?",
  description = "Tell us how your operations run today. Our certified consultants will show you Odoo configured around your workflows and outline an implementation plan that fits your scale.",
  actions = defaultActions,
  id,
}: SolutionsCtaSectionProps) => {
  return (
    <section id={id} className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#182540_0%,#1c2943_42%,#1a2740_100%)] px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_105%,rgba(255,115,0,0.14),transparent_30%),radial-gradient(circle_at_12%_20%,rgba(255,125,64,0.08),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(64,124,255,0.1),transparent_22%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-size-[78px_64px]" />
        <motion.div
          className="absolute left-1/3 top-0 size-80 -translate-y-1/2 rounded-full bg-secondary-500/15 blur-3xl"
          animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.1, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
            {title}{" "}
            <span className="bg-linear-to-r from-secondary to-secondary-500 bg-clip-text text-transparent">
              {highlight}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">{description}</p>
        </motion.div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map((action, index) => {
            const featured = index === 0;
            const className = `group flex h-full flex-col rounded-[22px] border p-6 transition duration-300 hover:-translate-y-1 ${
              featured
                ? "border-primary-400/40 bg-primary shadow-lg shadow-primary-500/25 hover:bg-primary-700"
                : "border-white/10 bg-white/5 backdrop-blur-sm hover:border-secondary-400/60"
            }`;
            const content = (
              <>
                <span
                  className={`flex size-11 items-center justify-center rounded-xl ${
                    featured ? "bg-white/15 text-white" : "bg-secondary-500/15 text-secondary-300"
                  }`}
                >
                  {action.icon}
                </span>
                <span className="mt-5 flex items-center gap-2 text-base font-bold">
                  {action.title}
                  <RightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className={`mt-2 text-sm ${featured ? "text-primary-100" : "text-slate-300"}`}>
                  {action.description}
                </span>
              </>
            );
            return (
              <motion.li
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                {action.external ? (
                  <a href={action.href} target="_blank" rel="noopener noreferrer" className={className}>
                    {content}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : action.href.startsWith("/") ? (
                  <Link href={action.href} className={className}>
                    {content}
                  </Link>
                ) : (
                  <a href={action.href} className={className}>
                    {content}
                  </a>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export function MonitorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
      <path d="m10 8.5 3.5 1.5L10 11.5v-3Z" />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <path d="M5 4h3.5l1.8 4.4-2.2 1.4a11 11 0 0 0 6.1 6.1l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export default SolutionsCtaSection;
