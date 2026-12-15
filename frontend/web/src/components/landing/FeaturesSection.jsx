"use client";

import Link from "next/link";
import { ArrowRight, Clock3, Leaf, MessageCircle, ScanSearch, Sprout } from "lucide-react";
import { useT } from "@/context/I18nContext";

const features = [
  { key: "diagnosis", href: "/login?redirect=%2Fdiagnosis", linkKey: "featureDiagnosisLink", icon: ScanSearch, tone: "bg-emerald-50 text-emerald-700" },
  { key: "chatbot", href: "/scan", linkKey: "featureChatbotLink", icon: MessageCircle, tone: "bg-lime-50 text-lime-700" },
  { key: "garden", href: "/login?redirect=%2Fmy-garden", linkKey: "featureGardenLink", icon: Sprout, tone: "bg-teal-50 text-teal-700" },
  { key: "history", href: "/login?redirect=%2Fhistory", linkKey: "featureHistoryLink", icon: Clock3, tone: "bg-amber-50 text-amber-700" },
];

export function FeaturesSection() {
  const t = useT();

  return (
    <>
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-11 max-w-2xl text-center sm:mb-14">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#078653]">{t("landing.featuresEyebrow")}</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#20352b] sm:text-4xl">{t("landing.featuresTitle")}</h2>
            <p className="mt-4 text-base leading-7 text-[#718078] sm:text-lg">{t("landing.featuresSubtitle")}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {features.map(({ key, href, linkKey, icon: Icon, tone }) => (
              <Link key={key} href={href} className="group flex min-h-52 flex-col rounded-[1.6rem] border border-[#e9ece5] bg-[#fcfbf7] p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-xl hover:shadow-emerald-950/5 sm:p-7">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone}`}><Icon size={23} /></span>
                <h3 className="mt-5 text-xl font-bold text-[#263b30]">{t(`landing.feature${key[0].toUpperCase()}${key.slice(1)}Title`)}</h3>
                <p className="mt-2 max-w-lg flex-1 text-sm leading-6 text-[#718078] sm:text-base">{t(`landing.feature${key[0].toUpperCase()}${key.slice(1)}Desc`)}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087544]">
                  {t(`landing.${linkKey}`)} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7f0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] border border-[#e5e9df] bg-white p-6 shadow-sm sm:p-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-12">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Leaf size={23} /></span>
              <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-[#20352b]">{t("landing.stepsTitle")}</h2>
              <p className="mt-3 leading-7 text-[#718078]">{t("landing.stepsSubtitle")}</p>
              <Link href="/register" className="mt-6 inline-flex items-center gap-2 font-bold text-[#087544] hover:text-[#065c36]">
                {t("landing.stepsCta")} <ArrowRight size={17} />
              </Link>
            </div>

            <ol className="grid gap-3 sm:grid-cols-3">
              {[1, 2, 3].map((step) => (
                <li key={step} className="rounded-2xl bg-[#f8f9f5] p-5">
                  <span className="font-serif text-3xl font-semibold text-[#0b8a58]">0{step}</span>
                  <h3 className="mt-3 font-bold text-[#263b30]">{t(`landing.step${step}Title`)}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#718078]">{t(`landing.step${step}Desc`)}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-5 text-[#89958d]">{t("landing.disclaimer")}</p>
        </div>
      </section>
    </>
  );
}
