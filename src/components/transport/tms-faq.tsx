"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Notify from "@/components/notify";
import { CautionIcon } from "@/components/icons";
import { tmsFaqs } from "@/constants/transport-management";

// Same accordion pattern as the contact page FAQ.
const TmsFaq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 bg-[#f8fafc] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.5 }}
          className="grid gap-4 text-center"
        >
          <div className="flex justify-center">
            <Notify className="w-fit border-secondary-200 bg-secondary-50 text-sm text-secondary-700">
              <CautionIcon />
              FAQs
            </Notify>
          </div>
          <h2 id="faq-title" className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-3">
          {tmsFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `tms-faq-panel-${index}`;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-900 sm:text-base">{faq.question}</span>
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition duration-300 ${
                        isOpen ? "rotate-45 border-secondary-300 text-secondary-600" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-3.5">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TmsFaq;
