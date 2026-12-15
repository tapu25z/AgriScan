"use client";
/**
 * I18nContext - Quản lý ngôn ngữ hiển thị cho toàn bộ web.
 *
 * Lựa chọn được lưu ở localStorage, đổi ngôn ngữ không reload trang và
 * không đổi URL.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, } from "react";
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, createTranslator, isLocale, } from "@agri-scan/shared";
const I18nContext = createContext(null);
export function I18nProvider({ children }) {
    // Luôn khởi tạo bằng ngôn ngữ mặc định để server và client render giống nhau,
    // tránh lỗi hydration mismatch. Lựa chọn thật được đọc ngay sau đó ở useEffect.
    const [locale, setLocaleState] = useState(DEFAULT_LOCALE);
    useEffect(() => {
        const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
        if (isLocale(saved) && saved !== locale)
            setLocaleState(saved);
        // Chỉ chạy một lần khi mount — đọc lựa chọn đã lưu.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    // Giữ <html lang="..."> khớp với ngôn ngữ đang hiển thị (cho screen reader & SEO).
    useEffect(() => {
        document.documentElement.lang = locale;
    }, [locale]);
    const setLocale = useCallback((next) => {
        setLocaleState(next);
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    }, []);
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
