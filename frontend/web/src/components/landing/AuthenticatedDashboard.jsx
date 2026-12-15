"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Leaf,
  LoaderCircle,
  ScanSearch,
  Sparkles,
  Sprout,
} from "lucide-react";
import { FREE_SCAN_LIMIT_PER_DAY, scanApi } from "@agri-scan/shared";
import { useAuth } from "@/hooks/useAuth";
import { useT } from "@/context/I18nContext";

function getGreetingKey() {
  const hour = new Date().getHours();
  if (hour < 12) return "home.greetingMorning";
  if (hour < 18) return "home.greetingAfternoon";
  return "home.greetingEvening";
}

function scanLabel(scan) {
  return scan?.topPrediction?.diseaseId?.name || scan?.label || "";
}

export function AuthenticatedDashboard() {
  const t = useT();
  const { user, isLoading: authLoading } = useAuth();
  const [scans, setScans] = useState([]);
  const [isLoadingScans, setIsLoadingScans] = useState(true);

  useEffect(() => {
    let active = true;
    scanApi.getScanHistory()
      .then((data) => {
        if (active) setScans(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setScans([]);
      })
      .finally(() => {
        if (active) setIsLoadingScans(false);
      });
    return () => { active = false; };
  }, []);

  const firstName = user?.fullName?.trim().split(/\s+/)[0] || t("home.uFallbackName");
  const greeting = t("home.dashboardGreeting", {
    period: t(getGreetingKey()),
    name: firstName,
  });
  const today = useMemo(() => new Date(), []);
  const todayScans = useMemo(() => scans.filter((scan) => {
    const date = new Date(scan.scannedAt);
    return !Number.isNaN(date.valueOf()) && date.toDateString() === today.toDateString();
  }), [scans, today]);
  const weeklyScans = useMemo(() => scans.filter((scan) => {
    const date = new Date(scan.scannedAt);
    const age = today.valueOf() - date.valueOf();
    return !Number.isNaN(date.valueOf()) && age >= 0 && age < 7 * 24 * 60 * 60 * 1000;
  }), [scans, today]);
  const scansRemaining = user?.plan === "FREE"
    ? Math.max(0, FREE_SCAN_LIMIT_PER_DAY - (Number(user?.dailyImageCount) || 0))
    : null;
  const recentScans = scans.slice(0, 4);

  if (authLoading && !user) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <LoaderCircle className="animate-spin text-emerald-700" size={30} />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1380px] px-4 pb-12 pt-8 sm:px-7 sm:pt-10 lg:px-10 lg:pt-12">
      <div className="mb-8 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
        <div>
          <h1 className="max-w-4xl font-serif text-3xl font-semibold leading-tight tracking-tight text-[#20352b] sm:text-4xl lg:text-[46px]">
            {greeting}
          </h1>
          <p className="mt-3 text-base text-[#728078] sm:text-lg">{t("home.dashboardSubtitle")}</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-semibold text-[#75837a] xl:pb-2">
          <CalendarDays size={17} />
          {today.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
        </div>
      </div>

      <section className="relative isolate overflow-hidden rounded-[30px] bg-gradient-to-br from-[#08633f] via-[#07563a] to-[#063d2c] px-6 py-8 text-white shadow-xl shadow-emerald-950/10 sm:px-10 sm:py-11 lg:px-12 lg:py-12">
        <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-32 -z-10 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />
        <div className="relative z-10 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-100/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-100">
            <Sparkles size={15} /> {t("home.dashboardHeroEyebrow")}
          </div>
          <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-[48px]">
            {t("home.dashboardHeroTitle")} <span className="italic text-emerald-300">{t("home.dashboardHeroHighlight")}</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-emerald-50/80 sm:text-lg sm:leading-8">
            {t("home.dashboardHeroBody")}
          </p>
          <Link href="/scan" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-[#fbfaf6] px-6 py-3 font-bold text-[#07563a] shadow-lg transition hover:-translate-y-0.5 hover:bg-white">
            {t("home.dashboardHeroCta")} <ArrowRight size={18} />
          </Link>
        </div>
        <div className="pointer-events-none absolute bottom-0 right-8 hidden h-[90%] w-[240px] items-end justify-center opacity-90 lg:flex">
          <div className="mb-7 flex h-40 w-40 items-center justify-center rounded-full bg-[#f7f6eb] shadow-2xl shadow-black/10">
            <Sprout size={88} strokeWidth={1.2} className="text-[#0b7c4b]" />
          </div>
        </div>
      </section>

      <section className="mt-9" aria-labelledby="dashboard-stats-title">
        <h2 id="dashboard-stats-title" className="mb-4 font-serif text-2xl font-semibold text-[#263b30]">{t("home.dashboardStatsTitle")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard icon={ScanSearch} label={t("home.statTotalScans")} value={isLoadingScans ? "—" : scans.length} />
          <StatCard icon={CalendarDays} label={t("home.statWeeklyScans")} value={isLoadingScans ? "—" : weeklyScans.length} />
          <StatCard
            icon={Leaf}
            label={t("home.statTodayScans")}
            value={scansRemaining === null ? t("home.unlimitedScans") : scansRemaining}
            detail={scansRemaining === null ? t(user?.plan === "VIP" ? "home.planVip" : "home.planPremium") : `${todayScans.length} / ${FREE_SCAN_LIMIT_PER_DAY}`}
          />
        </div>
      </section>

      <div className="mt-9 grid gap-5 xl:grid-cols-[1.45fr_1fr]">
        <section className="rounded-[26px] border border-[#e9eae3] bg-white/90 p-5 shadow-sm sm:p-7" aria-labelledby="recent-diagnoses-title">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 id="recent-diagnoses-title" className="font-serif text-2xl font-semibold text-[#263b30]">{t("home.recentDiagnoses")}</h2>
            <Link href="/history" className="inline-flex items-center gap-1 text-sm font-bold text-[#087544] hover:text-[#065c36]">
              {t("home.seeHistory")} <ChevronRight size={16} />
            </Link>
          </div>
          {isLoadingScans ? (
            <div className="flex min-h-40 items-center justify-center"><LoaderCircle className="animate-spin text-emerald-700" size={26} /></div>
          ) : recentScans.length ? (
            <div className="divide-y divide-[#eef0eb]">
              {recentScans.map((scan) => (
                <Link key={scan.id} href="/history" className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                  {scan.imageUrl ? (
                    <img src={scan.imageUrl} alt={scanLabel(scan)} className="h-16 w-16 shrink-0 rounded-2xl bg-[#eef2ec] object-cover" />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4ed] text-emerald-700"><Leaf size={25} /></div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold text-[#263b30]">{scanLabel(scan) || t("home.latestResult")}</p>
                    <p className="mt-1 text-sm text-[#78857d]">{new Date(scan.scannedAt).toLocaleString()}</p>
                  </div>
                  <span className="hidden shrink-0 rounded-full bg-[#edf7ef] px-3 py-1.5 text-xs font-bold text-[#087544] sm:inline-flex">
                    {t("home.confidence", { value: Math.round((scan.topPrediction?.confidence || 0) * 100) })}
                  </span>
                  <ChevronRight size={18} className="shrink-0 text-[#a0aaa3]" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex min-h-52 flex-col items-center justify-center rounded-2xl bg-[#f8f9f5] px-5 py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e6f3e9] text-[#087544]"><ScanSearch size={25} /></div>
              <h3 className="mt-4 font-bold text-[#263b30]">{t("home.historyEmptyTitle")}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#78857d]">{t("home.historyEmptyBody")}</p>
              <Link href="/scan" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#078653] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#067247]">
                {t("home.startDiagnosis")} <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </section>

        <section className="rounded-[26px] border border-[#e9eae3] bg-white/90 p-5 shadow-sm sm:p-7" aria-labelledby="today-care-title">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf4ed] text-[#087544]"><Check size={21} /></div>
            <h2 id="today-care-title" className="font-serif text-2xl font-semibold text-[#263b30]">{t("home.todayCare")}</h2>
          </div>
          <div className="mt-6 rounded-2xl bg-[#f8f9f5] p-5 sm:p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#728078] shadow-sm"><CircleHelp size={22} /></div>
            <h3 className="mt-4 font-bold text-[#263b30]">{t("home.noCareTasksTitle")}</h3>
            <p className="mt-2 text-sm leading-6 text-[#78857d]">{t("home.noCareTasksBody")}</p>
            <Link href="/my-garden" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#087544] hover:text-[#065c36]">
              {t("home.viewMyPlants")} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-4 rounded-2xl border border-dashed border-[#dce3db] p-4 text-sm leading-6 text-[#78857d]">
            <div className="flex items-center gap-2 font-semibold text-[#526158]"><Sprout size={17} className="text-[#087544]" /> {t("home.gardenTipTitle")}</div>
            <p className="mt-1 pl-6">{t("home.gardenTipBody")}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, detail }) {
  return (
    <div className="rounded-[24px] border border-[#e9eae3] bg-white/90 p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7c8981]">{label}</p>
          <p className="mt-3 font-serif text-4xl font-semibold text-[#087544]">{value}</p>
          {detail && <p className="mt-1 text-sm text-[#829087]">{detail}</p>}
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf4ed] text-[#087544]"><Icon size={21} /></div>
      </div>
    </div>
  );
}
