"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ImagePlus, Leaf, LoaderCircle, RotateCcw, ScanSearch, ShieldAlert } from "lucide-react";
import { useT } from "@/context/I18nContext";
import { useAuth } from "@/hooks/useAuth";
import { useScan } from "@/hooks/useScan";

export function DiagnosisPage() {
  const t = useT();
  const { user } = useAuth();
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const { scan, scanResult, isScanning, error, reset } = useScan();

  const selectFile = (event) => {
    const nextFile = event.target.files?.[0];
    if (!nextFile) return;
    setFile(nextFile);
    setPreview((oldPreview) => {
      if (oldPreview) URL.revokeObjectURL(oldPreview);
      return URL.createObjectURL(nextFile);
    });
    reset();
    event.target.value = "";
  };

  const handleScan = async () => {
    if (file) await scan(file);
  };

  const disease = scanResult?.topDisease;
  const prediction = scanResult?.predictions?.[0];
  const confidence = Number(prediction?.confidence ?? scanResult?.confidence ?? 0);
  const confidencePercent = Math.round(confidence > 1 ? confidence : confidence * 100);

  return (
    <div className="mx-auto w-full max-w-[1180px] px-4 pb-12 pt-8 sm:px-7 sm:pt-10 lg:px-10 lg:pt-12">
      <div className="mb-8">
        <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-[#718078]"><ScanSearch size={17} className="text-emerald-700" /> AgriScan</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold text-[#20352b] sm:text-4xl">{t("home.diagnosisTitle")}</h1>
        <p className="mt-2 max-w-2xl text-[#728078]">{t("home.diagnosisSubtitle")}</p>
      </div>

      {!user ? (
        <section className="rounded-3xl border border-[#e9eae3] bg-white p-8 text-center shadow-sm">
          <ShieldAlert className="mx-auto text-emerald-700" size={36} />
          <h2 className="mt-4 text-xl font-bold text-[#263b30]">{t("home.loginForDiagnosis")}</h2>
          <Link href="/login?redirect=/diagnosis" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#078653] px-5 py-3 font-bold text-white">{t("nav.login")} <ArrowRight size={17} /></Link>
        </section>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <section className="rounded-[26px] border border-[#e9eae3] bg-white p-5 shadow-sm sm:p-7">
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={selectFile} />
            <button type="button" onClick={() => fileRef.current?.click()} className="group flex min-h-[320px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-emerald-200 bg-[#f8faf6] text-center transition hover:border-emerald-400 hover:bg-emerald-50/50">
              {preview ? (
                <Image src={preview} alt={t("home.selectedPlantPhoto")} width={900} height={700} unoptimized className="max-h-[420px] w-full object-contain" />
              ) : (
                <>
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm"><ImagePlus size={30} /></span>
                  <span className="mt-5 text-lg font-bold text-[#263b30]">{t("home.choosePlantPhoto")}</span>
                  <span className="mt-2 max-w-sm px-5 text-sm leading-6 text-[#78857d]">{t("home.plantPhotoHint")}</span>
                </>
              )}
            </button>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#dce3db] px-5 font-bold text-[#405449] hover:bg-[#f5f7f2]"><ImagePlus size={18} /> {t("home.selectAnotherPhoto")}</button>
              <button type="button" disabled={!file || isScanning} onClick={handleScan} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#078653] px-6 font-bold text-white hover:bg-[#067247] disabled:cursor-not-allowed disabled:opacity-50">
                {isScanning ? <LoaderCircle className="animate-spin" size={18} /> : <ScanSearch size={18} />}
                {isScanning ? t("home.diagnosing") : t("home.runDiagnosis")}
              </button>
            </div>
            {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{t(error)}</p>}
          </section>

          <section className="rounded-[26px] border border-[#e9eae3] bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eaf4ed] text-[#087544]"><Leaf size={22} /></span>
              <h2 className="font-serif text-2xl font-semibold text-[#263b30]">{t("home.diagnosisResultTitle")}</h2>
            </div>
            {scanResult ? (
              <div className="mt-6">
                <div className="rounded-2xl bg-[#f6f8f3] p-5">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#7c8981]">{t("home.diagnosisConclusion")}</p>
                  <p className="mt-2 text-xl font-bold text-[#20352b]">{disease?.name || t("home.latestResult")}</p>
                  {confidence > 0 && <div className="mt-5">
                    <div className="mb-2 flex justify-between text-sm"><span className="text-[#718078]">{t("home.confidenceLabel")}</span><strong className="text-[#087544]">{confidencePercent}%</strong></div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#e5e9e2]"><div className="h-full rounded-full bg-[#078653]" style={{ width: `${Math.min(confidencePercent, 100)}%` }} /></div>
                  </div>}
                </div>
                <p className="mt-5 text-sm leading-6 text-[#78857d]">{t("home.diagnosisDisclaimer")}</p>
                <button type="button" onClick={() => { reset(); setFile(null); setPreview((old) => { if (old) URL.revokeObjectURL(old); return ""; }); }} className="mt-6 inline-flex items-center gap-2 font-bold text-[#087544] hover:text-[#065c36]"><RotateCcw size={17} /> {t("home.newDiagnosis")}</button>
                {scanResult.scanHistoryId && <p className="mt-5 flex items-center gap-2 text-sm text-[#718078]"><CheckCircle2 size={17} className="text-emerald-700" /> {t("home.diagnosisSaved")}</p>}
              </div>
            ) : (
              <div className="mt-6 flex min-h-[250px] flex-col items-center justify-center rounded-2xl bg-[#f8f9f5] px-6 text-center">
                <ScanSearch size={30} className="text-[#91a097]" />
                <p className="mt-4 max-w-sm text-sm leading-6 text-[#78857d]">{t("home.diagnosisPlaceholder")}</p>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
