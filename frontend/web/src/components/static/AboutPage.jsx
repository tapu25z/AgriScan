"use client";

import Link from "next/link";
import { ArrowRight, Clock3, Leaf, MessageCircle, ScanSearch, Sprout } from "lucide-react";
import { motion } from "framer-motion";
import { useT } from "@/context/I18nContext";

const features = [
  { key: "diagnosis", href: "/login?redirect=%2Fdiagnosis", icon: ScanSearch, color: "bg-emerald-50 text-emerald-700" },
  { key: "chatbot", href: "/scan", icon: MessageCircle, color: "bg-lime-50 text-lime-700" },
  { key: "garden", href: "/login?redirect=%2Fmy-garden", icon: Sprout, color: "bg-teal-50 text-teal-700" },
  { key: "history", href: "/login?redirect=%2Fhistory", icon: Clock3, color: "bg-amber-50 text-amber-700" },
];

export function AboutPage() {
  const t = useT();

  return (
    <div className="min-h-screen bg-[#fcfbf6] pt-16 text-[#20352b]">
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-28 -z-10 h-[34rem] w-[34rem] rounded-full bg-emerald-100/70 blur-3xl" />
        <div className="mx-auto grid min-h-[460px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-sm">
              <Leaf size={16} /> {t("about.web.eyebrow")}
            </div>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {t("about.web.title")} <span className="italic text-[#078653]">{t("about.web.highlight")}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[#66766d] sm:text-lg sm:leading-8">{t("about.web.intro")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/scan" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#078653] px-6 py-3 font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-[#067247]">
                <MessageCircle size={18} /> {t("about.web.chatCta")}
              </Link>
              <Link href="/login?redirect=%2Fdiagnosis" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#dce5dc] bg-white px-6 py-3 font-bold text-[#315544] transition hover:bg-emerald-50">
                {t("about.web.diagnosisCta")} <ArrowRight size={17} />
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.1 }} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-emerald-200/60 via-transparent to-lime-200/60 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0b6845] via-[#07553a] to-[#06412f] p-8 text-white shadow-2xl shadow-emerald-950/15 sm:p-10">
              <div className="flex h-64 items-center justify-center rounded-[1.5rem] border border-white/10 bg-white/[0.07] sm:h-72">
                <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-[#f4f5e9] text-[#0b8050] shadow-xl sm:h-52 sm:w-52">
                  <div className="absolute inset-4 rounded-full border border-emerald-900/10" />
                  <Sprout size={94} strokeWidth={1.25} />
                </div>
              </div>
              <p className="mt-5 text-center text-sm font-semibold text-emerald-50/90">{t("about.web.visualCaption")}</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#078653]">{t("about.web.featuresEyebrow")}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{t("about.web.featuresTitle")}</h2>
            <p className="mt-4 leading-7 text-[#718078]">{t("about.web.featuresIntro")}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {features.map(({ key, href, icon: Icon, color }, index) => (
              <motion.div key={key} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.35, delay: index * 0.06 }}>
                <Link href={href} className="group flex h-full min-h-52 flex-col rounded-[1.6rem] border border-[#e9ece5] bg-[#fcfbf7] p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-xl hover:shadow-emerald-950/5 sm:p-7">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${color}`}><Icon size={23} /></span>
                  <h3 className="mt-5 text-xl font-bold">{t(`about.web.${key}Title`)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[#718078] sm:text-base">{t(`about.web.${key}Desc`)}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087544]">{t(`about.web.${key}Link`)} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7f0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-[#e5e9df] bg-white p-6 shadow-sm sm:p-9 lg:p-12">
            <div className="mx-auto mb-9 max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-semibold tracking-tight">{t("about.web.stepsTitle")}</h2>
              <p className="mt-3 leading-7 text-[#718078]">{t("about.web.stepsIntro")}</p>
            </div>
            <ol className="grid gap-3 md:grid-cols-3">
              {[1, 2, 3].map((step) => (
                <li key={step} className="rounded-2xl bg-[#f8f9f5] p-5 sm:p-6">
                  <span className="font-serif text-3xl font-semibold text-[#0b8a58]">0{step}</span>
                  <h3 className="mt-3 font-bold">{t(`about.web.step${step}Title`)}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#718078]">{t(`about.web.step${step}Desc`)}</p>
                </li>
              ))}
            </ol>
            <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-5 text-[#89958d]">{t("about.web.disclaimer")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
