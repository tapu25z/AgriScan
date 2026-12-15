"use client";
import { LandingPage } from "@/components/landing/LandingPage";
import { AuthenticatedDashboard } from "@/components/landing/AuthenticatedDashboard";
import { Footer } from "@/components/layout/Footer";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { LoaderCircle } from "lucide-react";
export default function Home() {
    const { user, isLoading } = useAuth();
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const accessToken = params.get("accessToken");
        const refreshToken = params.get("refreshToken");
        if (accessToken && refreshToken) {
            localStorage.setItem("accessToken", accessToken);
            localStorage.setItem("refreshToken", refreshToken);
            // Xóa token khỏi URL
            window.history.replaceState({}, "", "/");
            // Reload để AuthProvider đọc lại localStorage + fetch profile
            window.location.reload();
        }
    }, []);
    if (isLoading && !user) {
        return <div className="flex min-h-screen items-center justify-center bg-[#fcfbf6]"><LoaderCircle className="animate-spin text-emerald-700" size={30}/></div>;
    }
    if (user) return <AuthenticatedDashboard />;
    return <><LandingPage /><Footer /></>;
}
