"use client";

import { Scanner } from "@/components/scan/Scanner";
import { useAuth } from "@/hooks/useAuth";
export default function ScanPage() {
    const { user } = useAuth();
    return <div className={user ? "" : "pt-24"}><Scanner /></div>;
}
