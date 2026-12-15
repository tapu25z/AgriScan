"use client";

import Link from "next/link";
import { ArrowRight, Leaf, MessageCircle, ScanSearch, Sprout } from "lucide-react";
import { motion } from "framer-motion";
import { useT } from "@/context/I18nContext";

export function HeroSection() {
  const t = useT();

  return (
    <section className="relative isolate overflow-hidden bg-[#fcfbf6]">
      <div className="pointer-events-none absolute -right-28 -top-24 -z-10 h-[34rem] w-[34rem] rounded-full bg-emerald-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 left-1/3 -z-10 h-96 w-96 rounded-full bg-lime-100/50 blur-3xl" />

      <div className="mx-auto grid min-h-[calc(88svh-4rem)] w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-semibold text-emerald-800 shadow-sm">
            <Leaf size={16} />
            {t("landing.heroEyebrow")}
          </div>
          <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#20352b] sm:text-5xl lg:text-6xl">
            {t("landing.heroTitle")} <span className="italic text-[#078653]">{t("landing.heroHighlight")}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#66766d] sm:text-lg sm:leading-8">
            {t("landing.heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/login?redirect=%2Fdiagnosis" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-[#078653] px-7 py-3.5 font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-[#067247]">
              {t("landing.heroCta")} <ArrowRight size={18} />
            </Link>
            <Link href="/scan" className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-[#dce5dc] bg-white/80 px-7 py-3.5 font-bold text-[#315544] transition hover:bg-white">
              <MessageCircle size={18} /> {t("landing.heroChatCta")}
            </Link>
          </div>
          <p className="mt-4 text-sm text-[#7a8980]">{t("landing.heroNote")}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-emerald-200/50 via-transparent to-lime-200/50 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#0b6845] via-[#07553a] to-[#06412f] p-6 text-white shadow-2xl shadow-emerald-950/15 sm:p-9">
            <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
            <div className="absolute -right-2 -top-6 h-36 w-36 rounded-full border border-white/10" />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-100/75">{t("landing.previewEyebrow")}</span>
                <span className="rounded-full border border-emerald-200/20 bg-white/10 px-3 py-1 text-xs text-emerald-100">AgriScan</span>
              </div>

              <div className="my-8 flex min-h-64 items-center justify-center rounded-[1.5rem] border border-white/10 bg-white/[0.07] sm:min-h-72">
                <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-[#f4f5e9] text-[#0b8050] shadow-xl shadow-black/10 sm:h-52 sm:w-52">
                  <div className="absolute inset-4 rounded-full border border-emerald-900/10" />
                  <Sprout size={94} strokeWidth={1.25} />
                  <span className="absolute -bottom-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-xs font-bold text-[#315544] shadow-lg">{t("landing.previewPhotoLabel")}</span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-300/15 text-emerald-200"><ScanSearch size={20} /></span>
                  <span className="text-sm font-semibold">{t("landing.previewDiagnosis")}</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.08] p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-300/15 text-lime-200"><MessageCircle size={20} /></span>
                  <span className="text-sm font-semibold">{t("landing.previewChatbot")}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
