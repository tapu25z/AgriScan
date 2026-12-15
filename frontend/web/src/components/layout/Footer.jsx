"use client";

import Link from "next/link";
import { useT } from "@/context/I18nContext";

export function Footer() {
  const t = useT();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#064E3B] py-10 text-sm text-emerald-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="space-y-3">
          <h2 className="brand-wordmark text-2xl leading-none">
            <span className="brand-agri">Agri</span>
            <span className="brand-scan">Scan</span>
          </h2>
          <p className="max-w-sm text-emerald-100/80">
            {t("footer.description")}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-white">{t("footer.contact")}</h3>
          <a
            href="mailto:support@agriscan.com"
            className="text-emerald-100/90 transition-colors hover:text-white"
          >
            support@agriscan.com
          </a>
        </div>

        <nav aria-label={t("footer.policies")} className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/terms" className="transition-colors hover:text-white">
            {t("footer.terms")}
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-white">
            {t("footer.privacy")}
          </Link>
          <Link href="/feedback" className="transition-colors hover:text-white">
            {t("footer.complaints")}
          </Link>
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-emerald-800 px-4 pt-5 text-xs text-emerald-300 sm:px-6 lg:px-8">
        © {year} AgriScan
      </div>
    </footer>
  );
}
