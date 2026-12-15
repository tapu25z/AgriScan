"use client";
/**
 * I18nContext - Quản lý ngôn ngữ hiển thị cho toàn bộ web.
 *
 * Giao diện web hiện cố định bằng tiếng Việt.
 */
import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { createTranslator } from "@agri-scan/shared";
const I18nContext = createContext(null);
export function I18nProvider({ children }) {
    const locale = "vi";
    const setLocale = useCallback(() => {}, []);
    useEffect(() => { document.documentElement.lang = "vi"; }, []);
    const value = useMemo(() => ({ locale, setLocale, t: createTranslator(locale) }), [locale, setLocale]);
    return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
export function useI18n() {
    const ctx = useContext(I18nContext);
    if (!ctx) {
        throw new Error("useI18n phải được dùng bên trong <I18nProvider>");
    }
    return ctx;
}
/** Đường tắt khi component chỉ cần dịch, không cần đổi ngôn ngữ. */
export function useT() {
    return useI18n().t;
}
