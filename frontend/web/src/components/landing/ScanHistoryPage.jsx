"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight, Leaf, LoaderCircle, ScanSearch } from "lucide-react";
import { scanApi } from "@agri-scan/shared";
import { useT } from "@/context/I18nContext";

export function ScanHistoryPage() {
  const t = useT();
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    scanApi.getScanHistory()
      .then((data) => { if (active) setScans(Array.isArray(data) ? data : []); })
      .catch(() => { if (active) setScans([]); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1380px] px-4 pb-12 pt-8 sm:px-7 sm:pt-10 lg:px-10 lg:pt-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#718078]">AgriScan</p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-[#20352b] sm:text-4xl">{t("home.historyTitle")}</h1>
          <p className="mt-2 text-[#728078]">{t("home.historySubtitle")}</p>
        </div>
        <Link href="/diagnosis" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#078653] px-5 font-bold text-white hover:bg-[#067247]">
          + {t("home.newDiagnosis")} <ArrowRight size={17} />
        </Link>
      </div>

      <section className="overflow-hidden rounded-[26px] border border-[#e9eae3] bg-white/90 shadow-sm">
        {loading ? (
          <div className="flex min-h-64 items-center justify-center"><LoaderCircle className="animate-spin text-emerald-700" size={28} /></div>
        ) : scans.length ? (
          <div className="divide-y divide-[#eef0eb] px-5 sm:px-7">
            {scans.map((scan) => {
              const label = scan?.topPrediction?.diseaseId?.name || scan?.label || t("home.latestResult");
              const confidence = Number(scan?.topPrediction?.confidence);
              return (
                <article key={scan.id} className="flex items-center gap-4 py-5">
                  {scan.imageUrl ? (
                    <img src={scan.imageUrl} alt={label} className="h-16 w-16 shrink-0 rounded-2xl bg-[#eef2ec] object-cover sm:h-20 sm:w-20" />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#eaf4ed] text-emerald-700 sm:h-20 sm:w-20"><Leaf size={27} /></div>
                  )}
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-bold text-[#263b30] sm:text-lg">{label}</h2>
                    <p className="mt-1 text-sm text-[#78857d]">{scan.scannedAt ? new Date(scan.scannedAt).toLocaleString() : "—"}</p>
                  </div>
                  {Number.isFinite(confidence) && (
                    <span className="hidden rounded-full bg-[#edf7ef] px-3 py-1.5 text-xs font-bold text-[#087544] sm:inline-flex">
                      {t("home.confidence", { value: Math.round(confidence * 100) })}
                    </span>
                  )}
                  <ChevronRight size={19} className="shrink-0 text-[#a0aaa3]" />
                </article>
              );
            })}
          </div>
        ) : (
          <div className="flex min-h-72 flex-col items-center justify-center px-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e6f3e9] text-[#087544]"><ScanSearch size={28} /></div>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-[#263b30]">{t("home.historyEmptyTitle")}</h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-[#78857d]">{t("home.historyEmptyBody")}</p>
            <Link href="/diagnosis" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#078653] px-5 py-3 font-bold text-white hover:bg-[#067247]">
              {t("home.startDiagnosis")} <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
