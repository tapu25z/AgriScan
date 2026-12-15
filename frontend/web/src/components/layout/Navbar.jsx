"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, User, LogOut, ChevronDown, Zap, ScanSearch, BookOpen, Store, Package, MessageSquare, } from "lucide-react";
import { cn } from "@agri-scan/shared";
import { useAuth } from "../../hooks/useAuth";
import { useT } from "@/context/I18nContext";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
export function Navbar() {
    const t = useT();
    const [isOpen, setIsOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isToolsOpen, setIsToolsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { user, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const userMenuRef = useRef(null);
    const toolsMenuRef = useRef(null);
    // `path` làm key React — ổn định khi đổi ngôn ngữ, khác với việc lấy nhãn làm key
    const navItems = [
        { name: t("nav.home"), path: "/" },
        { name: t("nav.about"), path: "/about" },
        ...(user ? [{
            name: t("nav.myGarden"),
            path: "/my-garden",
            activePath: "/my-garden",
        }] : []),
    ];
    const toolItems = [
        {
            name: t("nav.scan"),
            path: "/diagnosis",
            icon: ScanSearch,
            desc: t("nav.scanDesc"),
        },
        {
            name: t("nav.encyclopedia"),
            path: "/encyclopedia",
            icon: BookOpen,
            desc: t("nav.encyclopediaDesc"),
        },
        {
            name: t("nav.shop"),
            path: "/shop",
            icon: Store,
            desc: t("nav.shopDesc"),
        },
    ];
    const isToolActive = toolItems.some((item) => pathname.startsWith(item.path));
    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 8);
        window.addEventListener("scroll", onScroll, { passive: true });
        function handleClickOutside(event) {
            if (userMenuRef.current &&
                !userMenuRef.current.contains(event.target))
                setIsUserMenuOpen(false);
            if (toolsMenuRef.current &&
                !toolsMenuRef.current.contains(event.target))
                setIsToolsOpen(false);
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            window.removeEventListener("scroll", onScroll);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    const handleLogout = () => {
        setIsOpen(false);
        setIsToolsOpen(false);
        setIsUserMenuOpen(false);
        logout();
        router.push("/");
    };
    const closeMenus = () => {
        setIsOpen(false);
        setIsToolsOpen(false);
        setIsUserMenuOpen(false);
    };
    const isActive = (path) => path === "/" ? pathname === "/" : pathname.startsWith(path);
    return (<nav className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md shadow-gray-200/60 border-b border-gray-100"
            : "bg-white/80 backdrop-blur-sm border-b border-gray-100/60")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center gap-6">
          {/* Logo Section */}
          <Link href="/" onClick={closeMenus} className="flex items-center gap-2.5 shrink-0">
            <Image
              src="/agri-scan-logo-mark.png"
              alt="Agri-Scan"
              width={40}
              height={40}
              className="w-10 h-10 rounded-xl object-cover"
              priority
            />
            <div>
              <h1 className="brand-wordmark text-lg leading-none">
                <span className="brand-agri">Agri</span><span className="brand-scan">Scan</span>
              </h1>
            </div>
          </Link>

          {/* Cụm Navigation Giữa */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (<Link key={item.activePath || item.path} href={item.path} onClick={closeMenus} className={cn("relative flex items-center h-10 px-4 rounded-xl text-sm font-bold transition-all duration-200", isActive(item.activePath || item.path)
                ? "text-primary bg-primary/10"
                : "text-gray-600 hover:text-primary hover:bg-gray-50")}>
                {item.name}
                {isActive(item.activePath || item.path) && (<span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary"/>)}
              </Link>))}

            {/* Dropdown Tiện ích chỉ dành cho tài khoản đã đăng nhập */}
            {user && <>
            <div className="relative" ref={toolsMenuRef}>
              <button onClick={() => setIsToolsOpen(!isToolsOpen)} className={cn("relative flex items-center h-10 px-4 rounded-xl text-sm font-bold transition-all duration-200 gap-1.5", isToolActive || isToolsOpen
            ? "text-primary bg-primary/10"
            : "text-gray-600 hover:text-primary hover:bg-gray-50")}>
                {t("nav.tools")}
                <ChevronDown size={14} className={cn("transition-transform duration-300", isToolsOpen && "rotate-180")}/>
                {isToolActive && !isToolsOpen && (<span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary"/>)}
              </button>

              <AnimatePresence>
                {isToolsOpen && (<motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50">
                    <div className="flex flex-col gap-1">
                      {toolItems.map((item) => (<Link key={item.path} href={item.path} onClick={closeMenus} className={cn("flex items-center gap-3.5 p-3 rounded-xl transition-all", pathname === item.path
                    ? "bg-primary/5"
                    : "hover:bg-gray-50")}>
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", pathname === item.path
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-500")}>
                            <item.icon size={20}/>
                          </div>
                          <div className="text-left">
                            <div className={cn("text-sm font-bold", pathname === item.path
                    ? "text-primary"
                    : "text-gray-900")}>
                              {item.name}
                            </div>
                            <p className="text-[11px] text-gray-500 font-medium leading-tight mt-1">
                              {item.desc}
                            </p>
                          </div>
                        </Link>))}
                    </div>
                  </motion.div>)}
              </AnimatePresence>
            </div>
            </>}
          </div>

          {/* Guest chỉ thấy đăng nhập và đăng ký; tài khoản thấy hành động chẩn đoán. */}
          <div className="hidden lg:flex items-center justify-end gap-2 shrink-0">
            {user && <Link href="/diagnosis" onClick={closeMenus} className={cn("flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold transition-all duration-200", isActive("/diagnosis")
            ? "bg-primary text-white shadow-md shadow-primary/30"
            : "bg-primary/10 text-primary hover:bg-primary hover:text-white hover:shadow-md hover:shadow-primary/30")}>
              <Zap size={15}/>
              {t("nav.scan")}
            </Link>}

            {user && <div className="w-px h-5 bg-gray-200 mx-1"/>}

            {user ? (<div className="relative" ref={userMenuRef}>
                <button onClick={() => setIsUserMenuOpen(!isUserMenuOpen)} className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-full hover:bg-gray-100 transition-colors border border-transparent hover:border-gray-200 focus:outline-none">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-primary border-2 shadow-sm" style={{
                borderColor: user.plan === "VIP"
                    ? "#fbbf24"
                    : user.plan === "PREMIUM"
                        ? "#a855f7"
                        : "transparent",
                backgroundColor: user.plan === "VIP"
                    ? "#fffbeb"
                    : user.plan === "PREMIUM"
                        ? "#faf5ff"
                        : "rgba(16, 185, 129, 0.1)",
            }}>
                    <User size={15}/>
                  </div>
                  <span className="text-sm font-bold text-gray-700 max-w-30 truncate">
                    {user.fullName}
                  </span>
                  <ChevronDown size={13} className={cn("text-gray-400 transition-transform duration-200", isUserMenuOpen && "rotate-180")}/>
                </button>

                {/* Dropdown Người Dùng Desktop */}
                <AnimatePresence>
                  {isUserMenuOpen && (<motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-1.5 z-50">
                      <div className="px-4 py-2.5 border-b border-gray-50 mb-1">
                        <p className="text-sm font-bold text-gray-900 truncate">
                          {user.fullName}
                        </p>
                        <p className="text-[11px] text-gray-400 truncate font-medium">
                          {user.email}
                        </p>
                      </div>
                      <Link href="/profile" onClick={closeMenus} className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors">
                        <User size={16} className="text-gray-400"/> {t("nav.myProfile")}
                      </Link>
                      <Link href="/shop/orders" onClick={closeMenus} className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors">
                        <Package size={16} className="text-gray-400"/> {t("nav.myOrders")}
                      </Link>
                      <Link href="/feedback" onClick={closeMenus} className="flex items-center gap-2.5 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors">
                        <MessageSquare size={20} className="text-gray-400"/>
                        {t("nav.feedback")}
                      </Link>
                      <div className="border-t border-gray-50 mt-1.5 pt-1.5">
                        <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors text-left">
                          <LogOut size={16}/> {t("nav.logout")}
                        </button>
                      </div>
                    </motion.div>)}
                </AnimatePresence>
              </div>) : (<div className="flex items-center gap-2">
                <Link href="/login" onClick={closeMenus} className="inline-flex h-10 items-center justify-center rounded-full border border-gray-200 bg-white px-5 text-sm font-bold text-gray-700 transition hover:bg-gray-50">
                  {t("nav.login")}
                </Link>
                <Link href="/register" onClick={closeMenus} className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-bold text-white shadow-md shadow-primary/20 transition hover:bg-primary-dark">
                  {t("nav.register")}
                </Link>
              </div>)}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600 hover:text-primary hover:bg-gray-100 rounded-lg transition-colors">
              {isOpen ? <X size={22}/> : <Menu size={22}/>}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - ĐÃ KHÔI PHỤC PHẦN NGƯỜI DÙNG */}
      <AnimatePresence>
        {isOpen && (<motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden bg-white border-t border-gray-100 shadow-lg overflow-hidden">
            <div className="px-4 pt-3 pb-6 flex flex-col gap-1">
              {navItems.map((item) => (<Link key={item.activePath || item.path} href={item.path} onClick={closeMenus} className={cn("px-4 py-3 rounded-xl text-sm font-bold transition-all", isActive(item.activePath || item.path)
                    ? "text-primary bg-primary/10"
                    : "text-gray-700")}>
                  {item.name}
                </Link>))}

              {user && <div className="my-2 border-t border-gray-50 pt-3">
                <p className="px-4 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  {t("nav.tools")}
                </p>
                {toolItems.map((item) => (<Link key={item.path} href={item.path} onClick={closeMenus} className={cn("flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium", pathname === item.path
                    ? "text-primary bg-primary/5 font-bold"
                    : "text-gray-600")}>
                    <item.icon size={20}/>
                    {item.name}
                  </Link>))}
              </div>}

              {/* Phần người dùng trên Mobile */}
              <div className="mt-2 pt-4 border-t border-gray-100">
                {user ? (<div className="space-y-1">
                    <div className="flex items-center gap-3 px-4 py-3 mb-2 bg-gray-50 rounded-xl">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                        <User size={20}/>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">
                          {user.fullName}
                        </p>
                        <p className="text-[11px] text-gray-400 truncate font-medium">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <Link href="/profile" onClick={closeMenus} className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-gray-700 rounded-xl hover:bg-gray-50">
                      <User size={18}/> {t("nav.myProfile")}
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 rounded-xl hover:bg-red-50">
                      <LogOut size={18}/> {t("nav.logout")}
                    </button>
                  </div>) : (<div className="grid grid-cols-2 gap-2">
                    <Link href="/login" onClick={closeMenus} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-700">
                      {t("nav.login")}
                    </Link>
                    <Link href="/register" onClick={closeMenus} className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white shadow-md">
                      {t("nav.register")}
                    </Link>
                  </div>)}
              </div>
            </div>
          </motion.div>)}
      </AnimatePresence>
    </nav>);
}
