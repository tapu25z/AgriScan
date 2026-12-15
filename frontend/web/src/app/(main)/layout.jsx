"use client";
import { usePathname } from "next/navigation";
import { AuthenticatedAppShell } from "@/components/layout/AuthenticatedAppShell";
import { Navbar } from "@/components/layout/Navbar";
import { useAuth } from "@/hooks/useAuth";

const authRoutes = ["/login", "/register", "/forgot-password"];

export default function MainLayout({ children }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const isAuthRoute = authRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`));

  if (user && !isAuthRoute) {
    return <AuthenticatedAppShell>{children}</AuthenticatedAppShell>;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
