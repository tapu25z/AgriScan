"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronRight,
  Heart,
  History,
  House,
  Leaf,
  LogOut,
  Menu,
  MessageCircle,
  ScanSearch,
  Sprout,
  X,
} from "lucide-react";
import { FREE_SCAN_LIMIT_PER_DAY, cn } from "@agri-scan/shared";
import { useAuth } from "@/hooks/useAuth";
import { useT } from "@/context/I18nContext";

const navigation = [
  { key: "home", href: "/", icon: House },
  { key: "diagnosis", href: "/scan", icon: ScanSearch },
  { key: "myGarden", href: "/my-garden", icon: Sprout },
  { key: "care", href: "/weather", icon: Heart },
  { key: "buddy", href: "/scan?assistant=1", icon: MessageCircle },
  { key: "history", href: "/history", icon: History },
];

function initials(name = "") {
  return name.split(/\s+/).filter(Boolean).slice(-2).map((part) => part[0]).join("").toUpperCase() || "A";
}

export function AuthenticatedAppShell({ children }) {
  const t = useT();
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const scansUsed = Math.max(0, Number(user?.dailyImageCount) || 0);
  const scansRemaining = user?.plan === "FREE"
    ? Math.max(0, FREE_SCAN_LIMIT_PER_DAY - scansUsed)
    : null;

  const closeMobileNav = () => setMobileNavOpen(false);
  const handleLogout = async () => {
    closeMobileNav();
    await logout();
    router.push("/");
  };

  return (
    <div className="agri-app min-h-screen bg-[#fcfbf6] text-[#20352b]">
      {mobileNavOpen && (
        <button
          aria-label={t("home.closeNavigation")}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={closeMobileNav}
        />
      )}

      <aside className={cn(
        "agri-app-sidebar fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-[#e7e8df] bg-white/90 px-5 py-6 backdrop-blur-xl transition-transform duration-200 lg:translate-x-0",
        mobileNavOpen ? "translate-x-0" : "-translate-x-full",
      )}>
        <div className="flex h-14 items-center justify-between px-1">
          <Link href="/" onClick={closeMobileNav} className="flex items-center gap-3">
            <Image src="/agri-scan-logo-mark.png" alt="AgriScan" width={42} height={42} className="h-10 w-10 rounded-xl object-cover" priority />
            <span className="brand-wordmark text-xl leading-none">
              <span className="brand-agri">Agri</span><span className="brand-scan">Scan</span>
            </span>
          </Link>
          <button onClick={closeMobileNav} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden" aria-label={t("home.closeNavigation")}>
            <X size={20} />
          </button>
        </div>

        <nav aria-label={t("home.primaryNavigation")} className="mt-12 flex flex-1 flex-col gap-1.5">
          {navigation.map(({ key, href, icon: Icon }) => {
            const path = href.split("?")[0];
            const active = path === "/" ? pathname === "/" : pathname.startsWith(path);
            return (
              <Link
                key={key}
                href={href}
                onClick={closeMobileNav}
                className={cn(
                  "flex h-12 items-center gap-4 rounded-2xl px-4 text-[15px] font-semibold transition-colors",
                  active ? "bg-[#e8f3eb] text-[#087544]" : "text-[#526158] hover:bg-[#f2f4ef] hover:text-[#087544]",
                )}
              >
                <Icon size={21} strokeWidth={1.9} />
                <span>{t(`home.appNav.${key}`)}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 border-t border-[#eceee8] pt-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#dcefe2] font-bold text-[#087544]">
            {initials(user?.fullName)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-bold">{user?.fullName || t("home.account")}</div>
            <div className="truncate text-xs text-[#78857d]">{user?.email}</div>
          </div>
          <button onClick={handleLogout} aria-label={t("nav.logout")} title={t("nav.logout")} className="rounded-xl p-2 text-[#78857d] hover:bg-red-50 hover:text-red-600">
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[264px]">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#e7e8df] bg-[#fcfbf6]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-10">
          <button onClick={() => setMobileNavOpen(true)} className="rounded-xl p-2 text-[#526158] hover:bg-[#eef2eb] lg:hidden" aria-label={t("home.openNavigation")}>
            <Menu size={22} />
          </button>
          <div className="hidden items-center gap-2 text-sm font-medium text-[#718078] sm:flex">
            <Leaf size={17} className="text-[#0b8a58]" />
            {t("home.appGreeting")}
          </div>
          <div className="ml-auto flex items-center gap-2.5 sm:gap-4">
            <div className="hidden rounded-full border border-[#b8e1ca] bg-[#eff9f2] px-4 py-2 text-sm font-bold text-[#087544] sm:block">
              {scansRemaining === null ? t("home.unlimitedScans") : t("home.scansRemaining", { count: scansRemaining })}
            </div>
            <Link href="/scan" className="inline-flex h-11 items-center gap-2 rounded-full bg-[#078653] px-4 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-[#067247] sm:px-6 sm:text-base">
              <span className="text-lg leading-none">+</span>
              <span className="hidden sm:inline">{t("home.newDiagnosis")}</span>
              <span className="sm:hidden">{t("home.diagnose")}</span>
              <ChevronRight size={17} className="hidden sm:block" />
            </Link>
          </div>
        </header>
        <main id="app-main" className="min-h-[calc(100vh-4rem)]">{children}</main>
      </div>
    </div>
  );
}
